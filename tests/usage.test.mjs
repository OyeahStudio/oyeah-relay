import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parse,usage,summary} from '../local/usage.mjs';
import {run} from '../local/relay.mjs';
import {readFile,mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';

const codex=JSON.stringify({type:'item.completed',item:{type:'agent_message',text:'red'}})+'\n'+
  JSON.stringify({type:'turn.completed',usage:{input_tokens:100,cached_input_tokens:80,output_tokens:8,reasoning_output_tokens:3}});
const claude=JSON.stringify({type:'result',subtype:'success',result:'blue',usage:{input_tokens:10,cache_creation_input_tokens:20,cache_read_input_tokens:30,output_tokens:4}});
test('provider caches and reasoning are counted once',()=>{
  const a=parse('codex',codex),b=parse('claude',claude);
  assert.equal(a.tokens.total,108);
  assert.equal(b.tokens.total,64);
  assert.deepEqual(summary([a,b].map(x=>({...x,ok:true}))),{input:160,output:12,cacheRead:110,total:172});
});
test('unavailable counts never appear as zero and errors never become answers',()=>{
  assert.equal(usage('codex',{input_tokens:5,output_tokens:2}),null);
  assert.equal(summary([{ok:true,tokens:null}]),null);
  assert.throws(()=>parse('claude',claude.replace('success','error')));
  assert.throws(()=>parse('codex',codex+'\n{"type":"turn.failed"}'));
  assert.throws(()=>parse('codex',codex+'\n'+codex));
});
test('metrics distinguish first round, full exchange and oversize stop',async t=>{
  const dir=await mkdtemp(join(tmpdir(),'relay-usage-'));
  t.after(()=>rm(dir,{recursive:true,force:true}));
  const job={codex:'a',claude:'b'};
  const r=await run('exchange',job,dir,async n=>parse(n,n==='codex'?codex:claude));
  assert.equal(r.firstTokens.total,172);
  assert.equal(r.tokens.total,344);
  assert.ok(r.elapsedMs>=r.firstMs);
  assert.match(await readFile(join(r.dir,'report.html'),'utf8'),/344 tokens/);
  const stopped=await run('exchange',job,dir,async()=> 'é'.repeat(1025));
  assert.equal(stopped.results.length,2);
  assert.equal(stopped.complete,false);
  assert.match(stopped.stop,/2048/);
});

test('benchmark checks both directions through simulated CLI processes',async t=>{
  const {cp,writeFile,mkdir,readdir}=await import('node:fs/promises');
  const {spawnSync}=await import('node:child_process');
  const root=await mkdtemp(join(tmpdir(),'relay-simulation-'));
  t.after(()=>rm(root,{recursive:true,force:true}));
  const bin=join(root,'.local/bin');
  await mkdir(bin,{recursive:true});
  await cp(new URL('../local/',import.meta.url),join(root,'local'),{recursive:true});
  const relay=join(root,'local/relay.mjs');
  await writeFile(relay,(await readFile(relay,'utf8')).replace(/const bundled=.*?;/,"const bundled='missing';"));
  const bench=join(root,'local/benchmark.mjs');
  await writeFile(bench,(await readFile(bench,'utf8')).replace("process.platform==='darwin'","false"));
  const code=`#!/usr/bin/env node
const fs=require('node:fs');
const isClaude=process.argv[1].endsWith('claude');
if(process.argv[2]==='auth'){console.log('{"loggedIn":true}');process.exit(0)}
const input=fs.readFileSync(0,'utf8').trim();
const reply=input.endsWith('}')?JSON.parse(input.split('\\n').at(-1)).peer:input.match(/output only ([a-f0-9]+)/)[1];
if(isClaude){
  if(process.argv.at(-1)!=='json')process.exit(3);
  const event=JSON.parse(${JSON.stringify(claude)});
  console.log(JSON.stringify({...event,result:reply}));
}else{
  if(!process.argv.includes('--json'))process.exit(3);
  console.log(${JSON.stringify(codex)}.replace('red',reply));
}`;
  for(const name of ['claude','codex'])await writeFile(join(bin,name),code,{mode:0o700});
  const r=spawnSync(process.execPath,[bench],{cwd:root,env:{...process.env,HOME:root,PATH:bin+':'+process.env.PATH},encoding:'utf8',timeout:12000});
  assert.equal(r.status,0,r.stderr+r.stdout);
  const dir=(await readdir(root)).find(n=>n.startsWith('relay-run-'));
  const m=JSON.parse(await readFile(join(root,dir,'benchmark.json'),'utf8'));
  assert.ok(m.passed);
  assert.equal(m.tokens.total,344);
});
