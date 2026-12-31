import test from 'node:test';
import assert from 'node:assert/strict';
import { isSensitiveTaskFieldLabel, redactTaskFields } from '../sensitive-fields.js';

test('detects credential and recovery-secret field labels', () => {
  for (const label of ['Password', 'passphrase', 'API token', 'secret answer', 'Recovery code', 'private_key', 'security answer']) {
    assert.equal(isSensitiveTaskFieldLabel(label), true, label);
  }
  assert.equal(isSensitiveTaskFieldLabel('Campaign URL'), false);
});
test('redacts sensitive values for every caller and disables copying', () => {
  const result = redactTaskFields([
    { label: 'Username', value: 'worker@example.test', copy: true },
    { label: 'Supplied password', value: 'not-to-be-returned', copy: true }
  ]);
  assert.equal(result[0].value, 'worker@example.test');
  assert.equal(result[1].value, '[REDACTED — sensitive task fields are disabled]');
  assert.equal(result[1].copy, false);
  assert.deepEqual(redactTaskFields(null), []);
});
