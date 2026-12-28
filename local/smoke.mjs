import {run,invoke} from './relay.mjs';
import {homedir} from 'node:os';
import {join} from 'node:path';
import {readFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
const control=new AbortController();
for(const sig of ['SIGINT','SIGTERM'])process.once(sig,()=>control.abort());
let result;
try{result=await run('opinion',{brief:'Fictional Relay test. What is 12 + 23? Reply with digits only.'},homedir(),invoke,control.signal)}catch(e){console.error(e.message);process.exit(1)}
console.log(result.dir);
for(const item of result.results)console.log(item.name,item.ok?'Risposta ricevuta':item.error);
const answers=await Promise.all(result.results.filter(r=>r.ok).map(r=>readFile(join(result.dir,r.name+'-first.txt'),'utf8')));
const pass=result.complete&&answers.every(a=>a.trim()==='35');
console.log(pass?'Prova superata. Entrambe le risposte sono 35.':'Prova non superata. Verifica i risultati e gli accessi alle due CLI.');
if(!pass)process.exitCode=1;
if(process.platform==='darwin'&&!control.signal.aborted)execFileSync('/usr/bin/open',[join(result.dir,'report.html')]);
