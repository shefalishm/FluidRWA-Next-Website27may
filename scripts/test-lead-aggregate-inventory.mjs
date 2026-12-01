import assert from 'node:assert/strict';
import fs from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync(':memory:');
try {
  db.exec(fs.readFileSync('migrations/private-leads/0001_form_submissions.sql', 'utf8'));
  db.exec('CREATE TABLE historical_submissions (source_table TEXT, source_id TEXT, created_at TEXT, payload TEXT, PRIMARY KEY(source_table,source_id))');
  const insert = db.prepare('INSERT INTO form_submissions VALUES (?,?,?,?)');
  for (const [id, date, status, source] of [
    ['oct', '2026-10-01T00:00:00Z', 'qualified', 'submit-requirement'],
    ['nov', '2026-11-30T23:59:59Z', 'qa_test', 'investor-interest'],
    ['end', '2026-12-01T00:00:00Z', 'paid', 'submit-requirement'],
    ['before', '2026-09-30T23:59:59Z', 'new', 'submit-requirement']
  ]) insert.run('vendor_intro_requests', id, date, JSON.stringify({ status, request_source: source }));
  db.exec("INSERT INTO historical_submissions SELECT source_table,id,created_at,payload FROM form_submissions WHERE id='oct'");
  const sql = fs.readFileSync('scripts/lead-aggregate-inventory.sql', 'utf8');
  const statement = db.prepare(sql);
  // Enforce read-only execution as well as checking the returned aggregate shape.
  db.exec('PRAGMA query_only=ON');
  const rows = statement.all();
  assert.equal(rows.length, 3);
  assert.deepEqual(rows.map(row => [row.layer, row.month, row.unique_saved_records]), [
    ['archive', '2026-10', 1], ['working', '2026-10', 1], ['working', '2026-11', 1]
  ]);
  assert.equal(rows[0].raw_current_qualified_stage_records, 1);
  assert.equal(rows[2].explicitly_marked_qa, 1);
  assert.equal(rows[2].raw_investor_records, 1);
  assert.equal(Object.keys(rows[0]).some(key => ['payload', 'id', 'contact_email'].includes(key)), false);
  console.log('PASS: SELECT-only aggregate inventory, UTC boundaries and separate overlapping storage layers. In-memory database only.');
} finally {
  db.close();
}
