import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,cp,rm,writeFile,readFile,readdir,mkdir,realpath} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
import {join} from 'node:path';
import {tmpdir} from 'node:os';

test('same quality brief and model settings, only compact Codex receives the text profile',async t=>{
  const root=await mkdtemp(join(tmpdir(),'relay test-'));
  t.after(()=>rm(root,{recursive:true,force:true}));
  const bin=join(root,'bin');
  await mkdir(bin);
  await cp(new URL('../local/',import.meta.url),join(root,'local'),{recursive:true});
  const relay=join(root,'local/relay.mjs');
  await writeFile(relay,(await readFile(relay,'utf8')).replace(/const bundled=.*?;/,"const bundled='missing';"));
  await writeFile(join(bin,'codex'),`#!/usr/bin/env node
const fs=require('node:fs');
const argv=process.argv.slice(2);
fs.appendFileSync(process.env.HOME+'/calls',JSON.stringify({input:fs.readFileSync(0,'utf8'),argv})+'\\n');
const text=JSON.stringify({ordine:'B',totale:16580,margine:6,ritardo:1,esclusione:2,prova:false,nota:'B arriva in tempo e soddisfa il minimo.'});
console.log(JSON.stringify({type:'item.completed',item:{type:'agent_message',text}}));
console.log(JSON.stringify({type:'turn.completed',usage:{input_tokens:100,cached_input_tokens:0,output_tokens:55}}));
`,{mode:0o700});
  const run=spawnSync(process.execPath,[join(root,'local/quality.mjs')],{cwd:root,env:{...process.env,HOME:root,PATH:bin+':'+process.env.PATH},encoding:'utf8',timeout:12000});
  assert.equal(run.status,0,run.stderr);
  const [a,b]= (await readFile(join(root,'calls'),'utf8')).trim().split('\n').map(x=>JSON.parse(x));
  assert.equal(a.input,b.input);
  assert.deepEqual(b.argv.slice(0,-5),a.argv.slice(0,-1));
  assert.equal(b.argv.at(-4),'skills.include_instructions=false');
  assert.equal(b.argv.at(-2),'model_instructions_file='+JSON.stringify(await realpath(join(root,'local/text-mode.md'))));
  assert.ok(a.argv.includes('read-only')&&a.argv.includes('model_reasoning_effort="low"'));
  const dir=(await readdir(root)).find(n=>n.startsWith('relay-quality-'));
  const result=JSON.parse(await readFile(join(root,dir,'quality.json'),'utf8'));
  assert.equal(result.original.score,7);
  assert.equal(result.compact.score,7);
});
