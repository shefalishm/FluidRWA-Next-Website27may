-- SELECT-only inventory, NOT authoritative legitimate or qualified lead counts.
-- From the repository, using existing authorized Cloudflare access:
-- ./node_modules/.bin/wrangler d1 execute fluidrwa-private-leads --remote --json --file scripts/lead-aggregate-inventory.sql
-- UTC half-open dates. Adjust these literals for a different reporting period.
-- Keep archive and working totals separate: they overlap and must NOT be added.
-- Each count is unique by its storage-layer (source_table, source ID) primary key,
-- not by person, company or opportunity. Event tables are not enquiry totals.
-- Status counts below are raw current snapshots, without dashboard quarantine,
-- source-based QA exclusions, human verification or qualification history.
-- Missing tables cause an error rather than silently claiming complete coverage.
WITH inventory AS (
  SELECT 'working' AS layer, source_table, created_at, payload
  FROM form_submissions
  UNION ALL
  SELECT 'archive', source_table, created_at, payload
  FROM historical_submissions
)
SELECT layer, source_table, strftime('%Y-%m', created_at) AS month,
  COUNT(*) AS unique_saved_records,
  SUM(CASE WHEN json_extract(payload, '$.request_source') = 'investor-interest' THEN 1 ELSE 0 END) AS raw_investor_records,
  SUM(CASE WHEN json_extract(payload, '$.status') = 'qa_test' THEN 1 ELSE 0 END) AS explicitly_marked_qa,
  SUM(CASE WHEN json_extract(payload, '$.status') = 'spam' THEN 1 ELSE 0 END) AS explicitly_marked_spam,
  SUM(CASE WHEN json_extract(payload, '$.status') IN ('qualified', 'proposal_sent', 'paid') THEN 1 ELSE 0 END) AS raw_current_qualified_stage_records
FROM inventory
WHERE julianday(created_at) >= julianday('2026-10-01T00:00:00Z')
  AND julianday(created_at) < julianday('2026-12-01T00:00:00Z')
GROUP BY layer, source_table, month
ORDER BY layer, source_table, month;
