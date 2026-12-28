import {reconcile} from './delivery85.mjs';
import {stdin,stdout} from 'node:process';
try{
 const data=[];
 let size=0;
 for await(const chunk of stdin){
  size+=chunk.length;
  if(size>36000)throw Error();
  data.push(chunk);
 }
 const example=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Buffer.concat(data)));
 if(!example||Object.keys(example).sort().join()!=='events,observed')throw Error();
 const {expected,received,missing,extra}=reconcile(example.events,example.observed);
 stdout.write(JSON.stringify({version:1,expected,received,missing:missing.length,extra:extra.length,match:!missing.length&&!extra.length,authority:'none'})+'\n');
}catch{
 stdout.write('{"error":"invalid example","authority":"none"}\n');
 process.exitCode=1;
}
