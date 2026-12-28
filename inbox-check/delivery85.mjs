// Input must contain synthetic or pseudonymous event and receipt keys only.
export function reconcile(events,inbox){
 const valid=x=>typeof x==='string'&&/^[a-zA-Z0-9_-]{1,24}$/.test(x);
 const revision=x=>Number.isSafeInteger(x)&&x>0;
 if(!Array.isArray(events)||!Array.isArray(inbox)||!events.length||events.length>200||inbox.length>200)throw Error('Check row counts');
 const latest=new Map(),diff=new Map();
 for(const row of events){
  if(!Array.isArray(row)||row.length!==4||!valid(row[0])||!valid(row[1])||!revision(row[2])||typeof row[3]!=='boolean')throw Error('Check event fields');
  const [p,q,v,ok]=row,key=p+'/'+q;
  if(ok&&v>(latest.get(key)??0))latest.set(key,v);
 }
 for(const [key,v] of latest)diff.set(key+'/'+v,1);
 for(const item of inbox){
  if(typeof item!=='string'||item.length>66)throw Error('Check receipt');
  const parts=item.split('/');
  if(parts.length!==3||!valid(parts[0])||!valid(parts[1])||!revision(Number(parts[2]))||String(Number(parts[2]))!==parts[2])throw Error('Check receipt');
  diff.set(item,(diff.get(item)??0)-1);
 }
 const missing=[],extra=[];
 for(const [key,n] of diff){
  if(n>0)missing.push(key);
  for(let i=0;i>n;i--)extra.push(key);
 }
 return {expected:latest.size,received:inbox.length,missing:missing.sort(),extra:extra.sort()};
}
