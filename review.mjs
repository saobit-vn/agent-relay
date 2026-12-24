// Local case review. Never import a submission as code.
import {judge,decide} from './relay.mjs';
import {readFileSync,lstatSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
const eventsOf=text=>text.trim().split(/\r?\n/).map(line=>JSON.parse(line));
export function review(base,proposed){
 const original=judge(base);
 if(!original.results.every(r=>r[2]))throw Error('Inspect baseline');
 const report=judge(proposed);
 const known=eventsOf(base);
 const rows=eventsOf(proposed).map(([,id,events,expected])=>{
  const same=known.find(row=>row[2].join(',')===events.join(','));
  const conflict=known.some(row=>row[1]===id);
  const observed=decide(events);
  const path=events.map((_,i)=>decide(events.slice(0,i+1)));
  const firstTerminal=path.indexOf('STOP');
  const verdict=expected!==observed?'DISAGREEMENT':same?'DUPLICATE':conflict?'ID_CONFLICT':'REVIEW';
  return {id,verdict,expected,observed,path,reference:same?.[1]??null,
   terminalPrefix:firstTerminal<0?null:firstTerminal+1};
 });
 return {baseline:original.digest,proposal:report.digest,rows,automaticMerge:false};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 try{
  const file=process.argv[2],s=lstatSync(file);
  if(process.argv.length!==3||!s.isFile()||s.size>32768)throw Error();
  const result=review(readFileSync(new URL('./cases.ndjson',import.meta.url),'utf8'),readFileSync(file,'utf8'));
  console.log(JSON.stringify(result));
  if(result.rows.some(r=>r.verdict!=='REVIEW'))process.exitCode=1;
 }catch{console.error('Invalid submission or baseline');process.exitCode=2;}
}
