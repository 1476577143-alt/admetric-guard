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

///|
test "analyze_csvs_json merges several platform files" {
  let meta =
    "Reporting starts,Campaign name,Impressions,Link clicks,Amount spent (USD),Purchase conversion value\n" +
    "2026-12-01,单只款,10000,250,90,360\n"
  let tiktok =
    "日期,广告计划名称,展示次数,点击次数,消耗金额,转化价值\n" +
    "2026-12-01,单只款,8000,160,64,192\n"
  let json = analyze_csvs_json(meta + "\n@@@ADMETRIC_FILE@@@\n" + tiktok)
  assert_true(json.contains("\"insights\""))
  assert_true(json.contains("Meta · 单只款"))
  assert_true(json.contains("TikTok · 单只款"))
  assert_true(json.contains("\"alerts_markdown\""))
  assert_true(json.contains("\"ranking_markdown\""))
}
