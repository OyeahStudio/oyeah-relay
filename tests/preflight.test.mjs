import test from 'node:test';
import assert from 'node:assert/strict';
import {check} from '../local/preflight.mjs';
test('reject private files and synthetic identifiers in allowed files',()=>{
 const bytes=s=>Buffer.from(s);
 for(const name of ['private/a.md','.env','Project.txt','relay-context.txt','local/secret.mjs','assets/private.png','SKILL.md'])
  assert.throws(()=>check(name,bytes('ok')));
 for(const value of ['ghp_'+'a'.repeat(20),'https://drive.google.com/drive/folders/'+'a'.repeat(22),'/Users'+'/fiction/home'])
  assert.throws(()=>check('README.md',bytes(value)));
 check('README.md',bytes('Public example'));
});
test('reject personalized setup and provider links before release',()=>{
 for(const text of ['Drive folder '+'x'.repeat(30),'Private GitHub ' + 'example/private | CHATGPT PR 1 | CLAUDE PR 2 | allowed comment author example','https://docs.google.com/document/d/'+'x'.repeat(22),'https://drive.google.com/open?id='+'x'.repeat(22),'github_pat_'+'x'.repeat(30)])
  assert.throws(()=>check('START.md',Buffer.from(text)));
});
