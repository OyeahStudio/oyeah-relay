import test from 'node:test';
import assert from 'node:assert/strict';
import {brief} from '../local/brief.mjs';
const data={approved:true,question:'Compare openings A and B',facts:'Fictional notebook',constraints:'9 seconds',criteria:'Unprompted recall',dependencies:'Same landing page'};
test('marketing stays single-author, opinion requires separate selection',()=>{
 assert.match(brief(data,'marketing').brief,/one campaign draft/);
 assert.match(brief(data,'opinion').brief,/independently/);
 assert.throws(()=>brief(data,'other'));
 for(const patch of [{approved:false},{answer:'A'},{history:'prior'},{facts:'a@example.org'},{facts:'https://example.org'},{facts:'é'.repeat(5000)}])
  assert.throws(()=>brief({...data,...patch},'marketing'));
});
