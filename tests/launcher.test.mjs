import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,mkdirSync,writeFileSync,rmSync,copyFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join} from 'node:path';

test('Mac launcher accepts login at first prompt and retries typos', {skip:process.platform!=='darwin'},t=>{
  const dir=mkdtempSync(join(tmpdir(),'relay-launch-'));
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  mkdirSync(join(dir,'.local/bin'),{recursive:true});
  copyFileSync(new URL('../local/Prova-Relay.command',import.meta.url),join(dir,'test.command'));
  writeFileSync(join(dir,'relay.mjs'),'export function checkClaude(){ throw Error("non connesso") }');
  writeFileSync(join(dir,'smoke.mjs'),'console.log("MOCK_TEST")');
  writeFileSync(join(dir,'.local/bin/claude'),'#!/bin/sh\necho "MOCK $*"\n',{mode:0o700});
  for(const input of ['login\n','LOGIN\n','\n','typo\nLogin\n','stop\n']){
    const r=spawnSync('/bin/zsh',['-f','test.command'],{cwd:dir,input,env:{...process.env,HOME:dir},encoding:'utf8',timeout:5000});
    assert.equal(r.status,0,r.stderr);
    if(input==='stop\n')assert.doesNotMatch(r.stdout,/MOCK/);
    else assert.match(r.stdout,/MOCK auth login --claudeai\nMOCK_TEST/);
  }
});
