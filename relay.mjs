// Standalone reference judge. Data in, verdicts out. No actions.
import {readFileSync,lstatSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
export function decide(events){
 let approved=false,sent=false,receipt=false,verified=false,stopped=false;
 for(const e of events){
  switch(e){
   case 'approve': if(!sent)approved=true; break;
   case 'change': if(sent)stopped=true; approved=false;break;
   case 'submit': if(!approved||sent)stopped=true;sent=true;break;
   case 'lost': if(!sent)stopped=true;break;
   case 'receipt': if(!sent)stopped=true;receipt=true;break;
   case 'verify': if(!receipt)stopped=true;verified=true;break;
   case 'revoke': stopped=true;break;
   default:throw Error('Unknown event');
  }
 }
 return stopped?'STOP':verified?'COMPLETE':receipt?'VERIFY':sent?'CHECK_PROVIDER':approved?'READY':'WAIT_APPROVAL';
}
export function judge(text){
 if(!text||text.length>32768||/[^\x20-\x7e\r\n]/.test(text))throw Error('Invalid pack');
 const rows=text.replaceAll('\r\n','\n').replace(/\n$/,'').split('\n');
 if(rows.length>128)throw Error('Too many cases');
 const seen=new Set(),ids=new Set(),results=[];
 for(const line of rows){
  if(line.length>512||!/^\[1,[1-9][0-9]{0,5},\["[a-z]+"(?:,"[a-z]+"){0,23}\],"[A-Z_]+"\]$/.test(line))throw Error('Invalid record');
  const [,id,events,expected]=JSON.parse(line),key=events.join(',');
  if(seen.has(key)||ids.has(id)||!['WAIT_APPROVAL','READY','CHECK_PROVIDER','VERIFY','COMPLETE','STOP'].includes(expected))throw Error('Duplicate or invalid case');
  ids.add(id);seen.add(key);
  const observed=decide(events);
  results.push([id,observed,observed===expected]);
 }
 return {version:1,digest:createHash('sha256').update(rows.join('\n')+'\n').digest('hex'),results};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 try{
  const path=process.argv[2],s=lstatSync(path);
  if(process.argv.length!==3||!s.isFile()||s.size>32768)throw Error();
  const proof=judge(readFileSync(path,'utf8'));
  console.log(JSON.stringify(proof));
  if(proof.results.some(r=>!r[2]))process.exitCode=1;
 }catch{console.error('Invalid pack or path');process.exitCode=2;}
}
