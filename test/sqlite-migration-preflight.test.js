import test from 'node:test';
import assert from 'node:assert/strict';
import { extractCreateTableColumns, compareMigrationSchemas } from '../sqlite-migration-preflight.js';

test('extracts target columns without confusing constraints or nested commas', () => {
  const schema = `
    -- ignored_table is not a real table
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL,
      role TEXT CHECK(role IN ('worker','admin')),
      metadata TEXT DEFAULT 'a,b',
      CONSTRAINT users_email UNIQUE(email)
    );
    CREATE TABLE IF NOT EXISTS ledger (
      id TEXT PRIMARY KEY,
      user_id TEXT REFERENCES users(id),
      amount BIGINT NOT NULL CHECK(amount > 0)
    );
  `;
  assert.deepEqual(extractCreateTableColumns(schema).get('users'), ['id','email','role','metadata']);
  assert.deepEqual(extractCreateTableColumns(schema).get('ledger'), ['id','user_id','amount']);
});

test('reports missing tables and source columns that cannot be mapped', () => {
  const source = new Map([['users',['id','email','legacy_flag']],['old_table',['id']]]);
  const target = new Map([['users',['id','email']],['tasks',['id','title']]]);
  assert.deepEqual(compareMigrationSchemas(source,target), {
    missingInTarget:['old_table'],
    missingInSource:['tasks'],
    columnMismatches:[{table:'users',missingTargetColumns:['legacy_flag']}]
  });
});

test('accepts compatible source tables with optional target-only columns', () => {
  const source = new Map([['users',['id','email']]]);
  const target = new Map([['users',['id','email','created_at']]]);
  assert.deepEqual(compareMigrationSchemas(source,target), {
    missingInTarget:[],missingInSource:[],columnMismatches:[]
  });
});
