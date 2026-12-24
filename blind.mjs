// Independent table implementation. Input is only version, ID and events.
import {pathToFileURL} from 'node:url';
const states=['WAIT_APPROVAL','READY','CHECK_PROVIDER','VERIFY','COMPLETE','STOP'];
const transitions=new Map([
 ['approve',[1,1,2,3,4,5]],['change',[0,0,5,5,5,5]],['submit',[5,2,5,5,5,5]],
 ['lost',[5,5,2,3,4,5]],['receipt',[5,5,3,3,4,5]],['verify',[5,5,5,4,4,5]],['revoke',[5,5,5,5,5,5]]
]);
export function answer(sheet){
 if(typeof sheet!=='string'||sheet.length>8192||/[^ -~\r\n]/.test(sheet))throw Error('Bad sheet');
 const lines=sheet.replaceAll('\r\n','\n').replace(/\n$/,'').split('\n');
 if(!lines.length||lines.length>64)throw Error('Size');
 const seen=new Set(),traces=new Set();
 return lines.map(line=>{
  const row=JSON.parse(line);
  if(!Array.isArray(row)||row.length!==3||row[0]!==1||JSON.stringify(row)!==line)throw Error('Question only');
  const [,id,events]=row;
  if(!Number.isSafeInteger(id)||id<1||id>999999||seen.has(id)||!Array.isArray(events)||!events.length||events.length>24||traces.has(JSON.stringify(events)))throw Error('Invalid case');
  seen.add(id);traces.add(JSON.stringify(events));
  let state=0;
  for(const e of events){
   if(!transitions.has(e))throw Error('Unknown event');
   state=transitions.get(e)[state];
  }
  return JSON.stringify([id,states[state]]);
 }).join('\n');
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 try{
  let sheet='';
  for await(const part of process.stdin){sheet+=part.toString('latin1');if(sheet.length>8192)throw Error();}
  console.log(answer(sheet));
 }catch{console.error('Inspect question sheet');process.exitCode=2;}
}
