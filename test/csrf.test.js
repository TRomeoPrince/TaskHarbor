import test from 'node:test';
import assert from 'node:assert/strict';
import { validateMutationOrigin } from '../csrf.js';

const base={configuredOrigin:'https://taskharbor.example'};
test('accepts exact same-origin mutation',()=>{
  assert.deepEqual(validateMutationOrigin({...base,origin:'https://taskharbor.example',fetchSite:'same-origin'}),{ok:true});
});
test('rejects missing Origin rather than silently allowing mutation',()=>{
  assert.equal(validateMutationOrigin({...base,origin:undefined}).ok,false);
});
test('rejects cross-origin and lookalike origins',()=>{
  assert.equal(validateMutationOrigin({...base,origin:'https://evil.example'}).ok,false);
  assert.equal(validateMutationOrigin({...base,origin:'https://taskharbor.example.evil.test'}).ok,false);
});
test('rejects cross-site Fetch Metadata even if Origin is otherwise accepted',()=>{
  assert.equal(validateMutationOrigin({...base,origin:'https://taskharbor.example',fetchSite:'cross-site'}).ok,false);
});
test('rejects malformed or unestablished origin',()=>{
  assert.equal(validateMutationOrigin({...base,origin:'null'}).ok,false);
  assert.equal(validateMutationOrigin({origin:'https://taskharbor.example'}).ok,false);
});
test('normalizes default ports through URL origin comparison',()=>{
  assert.deepEqual(validateMutationOrigin({...base,origin:'https://taskharbor.example:443'}),{ok:true});
});

test('accepts only explicit origin aliases and rejects unrelated origins',()=>{
 assert.deepEqual(validateMutationOrigin({
  origin:'https://www.taskharbor.example',
  configuredOrigin:'https://taskharbor.example',
  configuredOrigins:['https://www.taskharbor.example']
 }),{ok:true});
 assert.equal(validateMutationOrigin({
  origin:'https://attacker.example',
  configuredOrigin:'https://taskharbor.example',
  configuredOrigins:['https://www.taskharbor.example']
 }).ok,false);
});
