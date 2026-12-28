// Offline comparison. Use fictional IDs only. No network or file writes.
import {reconcile} from './delivery85.mjs';
import {stdin,stdout} from 'node:process';
try{
 const parts=[];
 let size=0;
 for await(const part of stdin){
  size+=part.length;
  if(size>48000)throw Error();
  parts.push(part);
 }
 const input=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Buffer.concat(parts)));
 if(!input||Object.keys(input).sort().join()!=='after,before,events')throw Error();
 function check(observed){
  const {expected,received,missing,extra}=reconcile(input.events,observed);
  if(expected===0)throw Error();
  return {expected,received,missing:missing.length,extra:extra.length};
 }
 const before=check(input.before),after=check(input.after);
 const broken=row=>row.missing+row.extra>0;
 const outcome=broken(after)?(broken(before)?'still-missing-or-extra':'regression'):broken(before)?'corrected-in-example':'no-failure-shown';
 stdout.write(JSON.stringify({version:1,before,after,outcome,authority:'none'})+'\n');
}catch{
 stdout.write('{"error":"invalid comparison","authority":"none"}\n');
 process.exitCode=1;
}
