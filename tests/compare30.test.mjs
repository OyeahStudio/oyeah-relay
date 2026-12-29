import test from 'node:test';
import assert from 'node:assert/strict';
import {cases,compare} from '../local/compare30.mjs';
test('30 simulated pairs, alternating order, regression detected despite aggregate tie',async()=>{
 const seen=[];
 assert.equal(new Set(cases.map(([q])=>q)).size,30);
 const r=await compare(async(input,signal,compact)=>{
  const i=Math.floor(seen.length/2);
  seen.push([input,compact]);
  assert.ok(input.endsWith(cases[i][0]));
  const fail=(compact&&i===0)||(!compact&&i===1);
  return {text:fail?'?':String(cases[i][1]),tokens:{total:compact?5:10}};
 });
 assert.deepEqual(r.regressions,[1]);
 assert.equal(r.scores.compact,r.scores.original);
 assert.equal(r.savingPercent,50);
 assert.equal(seen.length,60);
 assert.deepEqual(seen.slice(0,4).map(x=>x[1]),[false,true,true,false]);
 await assert.rejects(compare(async()=>({text:'0'})),/Missing token/);
});
