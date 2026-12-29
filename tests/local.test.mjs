import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,readFile,rm,readdir,stat} from 'node:fs/promises';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {run,invoke} from '../local/relay.mjs';

async function temp(t){
  const root=await mkdtemp(join(tmpdir(),'relay-test-'));
  t.after(()=>rm(root,{recursive:true,force:true}));
  return root;
}
const fake=src=>[process.execPath,'-e',src];
const job={codex:'red',claude:'blue'};
test('parallel processes overlap, cwd and tasks are separate',async t=>{
  const root=await temp(t);
  const worker=(name,input,signal)=>invoke(name,input,signal,fake(`
    const fs=require('fs');
    const start=Date.now();
    const text=fs.readFileSync(0,'utf8');
    setTimeout(()=>console.log(JSON.stringify({start,end:Date.now(),text,cwd:process.cwd()})),450);
  `));
  const {dir,complete}=await run('parallel',job,root,worker);
  assert.ok(complete);
  const [a,b]=await Promise.all(Object.keys(job).map(async n=>{
    const f=join(dir,n+'-first.txt');
    assert.equal((await stat(f)).mode&0o077,0);
    return JSON.parse(await readFile(f,'utf8'));
  }));
  assert.ok(Math.max(a.start,b.start)<Math.min(a.end,b.end));
  assert.notEqual(a.cwd,b.cwd);
  assert.ok(a.text.includes('red')&&!a.text.includes('blue'));
  assert.ok(b.text.includes('blue')&&!b.text.includes('red'));
});
test('opinion is blind, never auto-starts exchange',async t=>{
  const inputs=[];
  const root=await temp(t);
  const worker=async(n,p)=>{inputs.push(p);return 'draft '+n};
  await run('opinion',{brief:'same'},root,worker);
  assert.equal(inputs.length,2);
  assert.equal(inputs[0],inputs[1]);
  assert.ok(!inputs[1].includes('draft codex'));
});
test('exchange passes quoted drafts once only',async t=>{
  const seen=[];
  const worker=async(n,p)=>{seen.push(p);return 'draft '+n};
  const r=await run('exchange',job,await temp(t),worker);
  assert.equal(seen.length,4);
  assert.match(seen[2],/"peer":"draft claude"/);
  assert.match(seen[3],/"peer":"draft codex"/);
  assert.ok(r.complete);
});
test('partial failure preserves the good output and stops exchange',async t=>{
  const r=await run('exchange',job,await temp(t),async n=>n==='claude'?'':'ok');
  assert.equal(r.complete,false);
  assert.deepEqual((await readdir(r.dir)).sort(),['codex-first.txt','report.html','status.json']);
});
test('rejects unknown actions, fields and oversized briefs before starting',async t=>{
  const root=await temp(t);
  for(const [mode,j] of [['shell',job],['parallel',{...job,command:'test'}],['opinion',{brief:'é'.repeat(4100)}]]){
    await assert.rejects(run(mode,j,root,async()=>assert.fail()));
  }
  assert.deepEqual(await readdir(root),[]);
});
test('cancellation, timeout, empty output, missing CLI, output limit and exit code',async()=>{
  const c=new AbortController();
  const call=(cmd,ms=2000)=>invoke('claude','test',c.signal,cmd,ms);
  await assert.rejects(call(fake('setInterval(()=>{},1000)'),100),/timeout/);
  await assert.rejects(call(fake('process.stdin.resume()')),/empty/);
  await assert.rejects(call(['/missing/relay-test']),/ENOENT/);
  await assert.rejects(call(fake('console.log("a".repeat(90000))')),/too large/);
  await assert.rejects(call(fake('process.exit(2)')),/exit 2/);
  const pending=call(fake('setInterval(()=>{},1000)'));
  setTimeout(()=>c.abort(),100);
  await assert.rejects(pending,/cancelled/);
});
test('HTML report escapes untrusted content and never overwrites a run',async t=>{
  const root=await temp(t);
  const worker=async()=>'<script>alert(1)</script>&';
  const a=await run('parallel',job,root,worker);
  const b=await run('parallel',job,root,worker);
  assert.notEqual(a.dir,b.dir);
  const html=await readFile(join(a.dir,'report.html'),'utf8');
  assert.match(html,/&lt;script&gt;/);
  assert.doesNotMatch(html,/<script>/);
});
test('worker does not inherit arbitrary secrets or echo private stderr',async()=>{
  const signal=new AbortController().signal;
  process.env.RELAY_FAKE_SECRET='private-string';
  try{
    assert.equal(await invoke('codex','test',signal,fake('process.stdin.resume();console.log(process.env.RELAY_FAKE_SECRET||"absent")')),'absent');
    await assert.rejects(invoke('codex','test',signal,fake('process.stdin.resume();console.error("private-string Operation not permitted");process.exitCode=1')),/^Error: codex permission denied$/);
  }finally{delete process.env.RELAY_FAKE_SECRET}
});
test('Claude login is verified before use, no identity or raw error exposed',async()=>{
  const {checkClaude}=await import('../local/relay.mjs');
  const auth=(status,loggedIn)=>()=>({status,stdout:JSON.stringify({loggedIn,email:'private'})});
  assert.doesNotThrow(()=>checkClaude(auth(0,true)));
  assert.throws(()=>checkClaude(auth(1,false)),/^Error: Claude Code non connesso\. Apri Prova-Relay.command per accedere\.$/);
  assert.throws(()=>checkClaude(()=>({status:1,stdout:'private'})),/non verificabile/);
  assert.throws(()=>checkClaude(auth(0,false)),/non verificabile/);
});
test('opinion delays disk writes and does not include answers in status',async t=>{
  const root=await temp(t);
  const r=await run('opinion',{brief:'Neutral question'},root,async(n,input)=>{
    assert.doesNotMatch(input,/CANARY/);
    if(n==='claude'){
      await new Promise(resolve=>setTimeout(resolve,60));
      const [dir]=await readdir(root);
      assert.deepEqual(await readdir(join(root,dir)),[]);
    }
    return 'CANARY-'+n;
  });
  assert.ok(r.complete && r.procedure.sameInput && r.procedure.bothAnswered);
  assert.doesNotMatch(await readFile(join(r.dir,'status.json'),'utf8'),/CANARY|Neutral question/);
  assert.equal(await readFile(join(r.dir,'codex-first.txt'),'utf8'),'CANARY-codex\n');
});
