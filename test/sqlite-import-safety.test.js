import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveImportMode } from '../sqlite-import-safety.js';

test('defaults to dry-run without a write flag', () => {
  assert.equal(resolveImportMode(['--source=backup.sqlite']), 'dry-run');
});
test('requires explicit empty-destination confirmation for writes', () => {
  assert.throws(() => resolveImportMode(['--apply']), /confirm-empty-destination/);
  assert.equal(resolveImportMode(['--apply','--confirm-empty-destination']), 'apply');
});
test('does not accept confirmation without apply', () => {
  assert.throws(() => resolveImportMode(['--confirm-empty-destination']), /only together with --apply/);
});
