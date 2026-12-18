import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';

test('first administrator bootstrap requires a secret and never prints a generated password',()=>{
 const result=spawnSync(process.execPath,['--input-type=module','-e',"await import('./server.js')"],{
  cwd:process.cwd(),
  encoding:'utf8',
  env:{...process.env,NO_LISTEN:'1',DB_PATH:':memory:',ADMIN_PASSWORD:''}
 });
 assert.notEqual(result.status,0);
 assert.match(result.stderr,/Set ADMIN_EMAIL and a unique ADMIN_PASSWORD/);
 assert.doesNotMatch(result.stdout+result.stderr,/Initial admin:.*Password:/);
});
