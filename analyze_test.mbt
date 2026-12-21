///|
test "analyze_csv_json bundles validation and four summaries" {
  let csv =
    "date,campaign,impressions,clicks,spend,revenue\n" +
    "2026-12-01,单只款,10000,250,90,360\n" +
    "2026-12-01,双只款,,120,60,150\n"
  let json = analyze_csv_json(csv)
  assert_true(json.contains("\"validation\""))
  assert_true(json.contains("\"week\""))
  assert_true(json.contains("\"month\""))
  assert_true(json.contains("\"quarter\""))
  assert_true(json.contains("\"year\""))
  // The row with empty impressions is flagged and skipped.
  assert_true(json.contains("missing_value"))
  assert_true(json.contains("\"skipped_rows\":1"))
  // Markdown table for direct pasting into a weekly report.
  assert_true(json.contains("单只款"))
}
