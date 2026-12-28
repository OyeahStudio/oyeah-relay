import {randomBytes} from 'node:crypto';
import {readFile,writeFile} from 'node:fs/promises';
import {homedir} from 'node:os';
import {join} from 'node:path';
import {run,invoke} from './relay.mjs';
import {execFileSync} from 'node:child_process';
const ctrl=new AbortController();
for(const sig of ['SIGINT','SIGTERM'])process.once(sig,()=>ctrl.abort());
const tasks=Object.fromEntries(['codex','claude'].map(n=>[n,randomBytes(5).toString('hex')]));
const job=Object.fromEntries(Object.entries(tasks).map(([name,value])=>[name,
  'First round: output only '+value+'. Revision round: return ONLY the exact peer value from the drafts JSON. No quotes.']));
try{
  const r=await run('exchange',job,homedir(),invoke,ctrl.signal);
  let passed=r.complete;
  for(const [name,peer] of [['codex','claude'],['claude','codex']]){
    for(const phase of ['first','reply']){
      if(!passed)break;
      const actual=await readFile(join(r.dir,name+'-'+phase+'.txt'),'utf8');
      passed=actual.trim()===tasks[phase==='first'?name:peer];
    }
  }
  const metrics={test:'exchange-v1',passed,firstMs:r.firstMs,elapsedMs:r.elapsedMs,firstTokens:r.firstTokens,tokens:r.tokens};
  await writeFile(join(r.dir,'benchmark.json'),JSON.stringify(metrics,null,2)+'\n',{mode:0o600,flag:'wx'});
  console.log(r.dir,metrics);
  console.log(passed?'Scambio verificato in entrambe le direzioni.':'Scambio non verificato.');
  if(!passed||!r.tokens)process.exitCode=1;
  if(process.platform==='darwin'&&!ctrl.signal.aborted)execFileSync('/usr/bin/open',[join(r.dir,'report.html')]);
}catch(e){console.error(e.message);process.exitCode=1}
