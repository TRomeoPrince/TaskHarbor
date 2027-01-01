import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { extractCreateTableColumns, compareMigrationSchemas } from '../sqlite-migration-preflight.js';

const source = process.argv.find(arg => arg.startsWith('--source='))?.slice(9);
if (!source) throw new Error('Usage: node scripts/inspect-sqlite.js --source=/path/to/frozen-backup.sqlite');
const sqlite = new DatabaseSync(source, { readOnly: true });
try {
  sqlite.exec('PRAGMA foreign_keys = ON');
  const schemaText = readFileSync(new URL('../neon-schema.sql', import.meta.url), 'utf8');
  const targetTables = extractCreateTableColumns(schemaText);
  const sourceNames = sqlite.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name").all().map(row => row.name);
  const sourceTables = new Map();
  const counts = [];
  for (const table of sourceNames) {
    const quoted = '"' + table.replaceAll('"', '""') + '"';
    const columns = sqlite.prepare('PRAGMA table_info(' + quoted + ')').all().map(row => row.name);
    sourceTables.set(table, columns);
    const count = sqlite.prepare('SELECT COUNT(*) AS count FROM ' + quoted).get().count;
    counts.push({ table, rows: Number(count), columns: columns.length });
  }
  const integrity = sqlite.prepare('PRAGMA integrity_check').all().map(row => row.integrity_check);
  const foreignKeyErrors = sqlite.prepare('PRAGMA foreign_key_check').all();
  const comparison = compareMigrationSchemas(sourceTables, targetTables);
  const report = {
    source: 'read-only SQLite backup',
    integrity: integrity.length === 1 && integrity[0] === 'ok' ? 'ok' : 'failed',
    foreignKeyViolations: foreignKeyErrors.length,
    sourceTableCount: sourceTables.size,
    targetTableCount: targetTables.size,
    missingInTarget: comparison.missingInTarget,
    missingInSource: comparison.missingInSource,
    columnMismatches: comparison.columnMismatches,
    tables: counts
  };
  console.log(JSON.stringify(report, null, 2));
  if (report.integrity !== 'ok' || report.foreignKeyViolations || report.missingInTarget.length || report.columnMismatches.length) {
    process.exitCode = 2;
  }
} finally {
  sqlite.close();
}
