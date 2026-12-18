/**
 * Read-only SQLite migration preflight helpers.
 * No row values are returned; reports only schema names, counts and integrity status.
 */
function stripSqlComments(sql) {
  return sql.replace(/--[^\r\n]*/g, '').replace(/\/\*[\s\S]*?\*\//g, '');
}

export function extractCreateTableColumns(schemaText) {
  const sql = stripSqlComments(String(schemaText || ''));
  const tables = new Map();
  const startPattern = /CREATE\s+TABLE\s+IF\s+NOT\s+EXISTS\s+["']?([A-Za-z_][A-Za-z0-9_]*)["']?\s*\(/gi;
  let match;
  while ((match = startPattern.exec(sql))) {
    const table = match[1];
    let depth = 1;
    let quote = null;
    let end = startPattern.lastIndex;
    for (; end < sql.length && depth > 0; end++) {
      const ch = sql[end];
      if (quote) {
        if (ch === quote && sql[end + 1] === quote) { end++; continue; }
        if (ch === quote) quote = null;
        continue;
      }
      if (ch === "'" || ch === '"' || ch === '`') { quote = ch; continue; }
      if (ch === '(') depth++;
      else if (ch === ')') depth--;
    }
    if (depth !== 0) throw new Error('Unclosed CREATE TABLE definition: ' + table);
    const body = sql.slice(startPattern.lastIndex, end - 1);
    const parts = [];
    let partStart = 0;
    depth = 0;
    quote = null;
    for (let i = 0; i < body.length; i++) {
      const ch = body[i];
      if (quote) {
        if (ch === quote && body[i + 1] === quote) { i++; continue; }
        if (ch === quote) quote = null;
        continue;
      }
      if (ch === "'" || ch === '"' || ch === '`') { quote = ch; continue; }
      if (ch === '(') depth++;
      else if (ch === ')') depth--;
      else if (ch === ',' && depth === 0) {
        parts.push(body.slice(partStart, i).trim());
        partStart = i + 1;
      }
    }
    parts.push(body.slice(partStart).trim());
    const columns = [];
    for (const item of parts) {
      const token = item.match(/^["']?([A-Za-z_][A-Za-z0-9_]*)["']?\s+/);
      if (!token) continue;
      const name = token[1];
      if (/^(CONSTRAINT|PRIMARY|UNIQUE|FOREIGN|CHECK|EXCLUDE)$/i.test(name)) continue;
      columns.push(name);
    }
    tables.set(table, columns);
    startPattern.lastIndex = end;
  }
  return tables;
}

export function compareMigrationSchemas(sourceTables, targetTables) {
  const missingInTarget = [...sourceTables.keys()].filter(name => !targetTables.has(name)).sort();
  const missingInSource = [...targetTables.keys()].filter(name => !sourceTables.has(name)).sort();
  const columnMismatches = [];
  for (const [table, sourceColumns] of sourceTables) {
    const targetColumns = targetTables.get(table);
    if (!targetColumns) continue;
    const missing = sourceColumns.filter(name => !targetColumns.includes(name));
    if (missing.length) columnMismatches.push({ table, missingTargetColumns: missing.sort() });
  }
  return { missingInTarget, missingInSource, columnMismatches };
}
