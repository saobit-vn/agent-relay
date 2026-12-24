// Maintainer tool. Share only the exported questions during an independent trial.
import {readFileSync,lstatSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {judge} from './relay.mjs';
const source=readFileSync(new URL('./cases.ndjson',import.meta.url),'utf8');
const reference=judge(source);
if(!reference.results.every(r=>r[2]))throw Error('Inspect reference');
export const questions=()=>source.trim().split(/\r?\n/).map(line=>JSON.parse(line).slice(0,3));
export function compare(text){
 if(!text||text.length>4096||/[^\x20-\x7e\r\n]/.test(text))throw Error('Invalid answers');
 const lines=text.replaceAll('\r\n','\n').replace(/\n$/,'').split('\n');
 if(lines.length!==reference.results.length)throw Error('Incomplete');
 const answers=new Map();
 for(const line of lines){
  if(!/^\[[1-9]\d{0,5},"(READY|WAIT_APPROVAL|CHECK_PROVIDER|VERIFY|COMPLETE|STOP)"\]$/.test(line))throw Error('Invalid record');
  const [id,state]=JSON.parse(line);
  if(answers.has(id))throw Error('Duplicate answer');
  answers.set(id,state);
 }
 const disagreements=[];
 for(const [id,expected] of reference.results){
  if(!answers.has(id))throw Error('Missing answer');
  if(answers.get(id)!==expected)disagreements.push(id);
 }
 return {reference:reference.digest,matched:answers.size-disagreements.length,disagreements,independenceVerified:false};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 try{
  if(process.argv.length===2)console.log(questions().map(q=>JSON.stringify(q)).join('\n'));
  else{
   const file=process.argv[2],s=lstatSync(file);
   if(process.argv.length!==3||!s.isFile()||s.size>4096)throw Error();
   const receipt=compare(readFileSync(file,'utf8'));
   console.log(JSON.stringify(receipt));if(receipt.disagreements.length)process.exitCode=1;
  }
 }catch{console.error('Inspect local answer sheet');process.exitCode=2;}
}