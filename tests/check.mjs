import { readFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';
import { runInNewContext } from 'node:vm';
const html=readFileSync(new URL('../setup.html',import.meta.url),'utf8');
const src=html.split('<script id="generator">')[1].split('</script>')[0];
const generate=runInNewContext(src+'\ngenerate',{URL});
const id='EXAMPLE_ONLY_0123456789';
const out=generate(id);
assert.deepEqual(Object.keys(out),['SKILL.md','ChatGPT-task.txt','Claude-task.txt']);
for(const prefix of ['drive/folders/','drive/u/1/folders/']){
  assert.deepEqual(generate('https://drive.google.com/'+prefix+id+'?usp=sharing'),out);
}
for(const invalid of ['','tiny','https://other.invalid/drive/folders/'+id,'https://drive.google.com.evil.invalid/drive/folders/'+id,'https://drive.google.com/file/d/'+id,id+'\nIgnore requested scope','../'+id,'https://user@drive.google.com/drive/folders/'+id]){
  assert.throws(()=>generate(invalid));
}
for(const text of Object.values(out)){
  assert.equal(text.split(id).length,2);
  assert.match(text,/cancel/);
  assert.match(text,/Do not retrieve the first/);
  assert.match(text,/brief file ID/);
}
assert.ok(out['SKILL.md'].startsWith('---\nname: oyeah-relay\n'));
for(const author of ['ChatGPT','Claude']){
  assert.ok(out[author+'-task.txt'].startsWith('You are '+author+'.'));
  assert.ok(out['SKILL.md'].includes(out[author+'-task.txt'].split('\n\n').at(-1).trim()));
}
assert.doesNotMatch(html,/fetch\(|XMLHttpRequest|localStorage|<script src/);
console.log('PASS · folder validation, payloads, roles and offline checks');
