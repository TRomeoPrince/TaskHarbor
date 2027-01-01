import { readFile } from 'node:fs/promises';
import { pool } from '../postgres.js';

// Explicit additive migration. Never runs during server startup.
try {
  if (!process.argv.includes('--apply')) {
    throw new Error('Telegram test schema requires explicit --apply after reviewing the target database.');
  }
  const sql = await readFile(new URL('../telegram-test-schema.sql', import.meta.url), 'utf8');
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query(sql);
    await client.query('COMMIT');
    console.log('Telegram testing-lab schema applied. Existing TaskHarbor tables and records were not rewritten.');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
} finally {
  await pool.end();
}
