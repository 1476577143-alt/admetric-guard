///|
test "detect_platform recognises Meta, TikTok and Google exports" {
  let meta = "Reporting starts,Campaign name,Impressions,Link clicks,Amount spent (USD),Purchases,Purchase conversion value\n" +
    "2026-12-01,单只款,10000,250,90,12,360\n"
  let tiktok = "日期,广告计划名称,展示次数,点击次数,消耗金额,转化次数,转化价值\n" +
    "2026-12-01,单只款,8000,160,64,6,192\n"
  let google = "Day,Campaign,Impr.,Clicks,Cost,Conversions,Conversions value\n" +
    "2026-12-01,单只款,5000,90,40,3,120\n"
  assert_eq(detect_platform(meta), "Meta")
  assert_eq(detect_platform(tiktok), "TikTok")
  assert_eq(detect_platform(google), "Google")
  assert_eq(detect_platform("date,campaign,impressions,clicks,spend\n"), "")
}

///|
test "normalize_csv unifies platform headers and date formats" {
  let meta = "Reporting starts,Campaign name,Impressions,Link clicks,Amount spent (USD),Purchases,Purchase conversion value\n" +
    "2026-12-01,单只款,10000,250,90,12,360\n"
  let normalized = normalize_csv(meta)
  assert_true(
    normalized.contains("2026-12-01,单只款,10000,250,90,360,12,Meta"),
  )
  let google = "Day,Campaign,Impr.,Clicks,Cost,Conversions,Conversions value\n" +
    "\"Dec 2, 2026\",双只款,5000,90,40,3,120\n"
  assert_true(
    normalize_csv(google).contains(
      "2026-12-02,双只款,5000,90,40,120,3,Google",
    ),
  )
  let slash = "日期,广告组名称,展示量,点击量,花费,收入\n2026/12/03,礼盒款,3000,60,25,80\n"
  assert_true(
    normalize_csv(slash).contains("2026-12-03,礼盒款,3000,60,25,80"),
  )
}

///|
test "merge_csvs combines platforms and prefixes campaign names" {
  let meta = "Reporting starts,Campaign name,Impressions,Link clicks,Amount spent (USD),Purchase conversion value\n" +
    "2026-12-01,单只款,10000,250,90,360\n"
  let tiktok = "日期,广告计划名称,展示次数,点击次数,消耗金额,转化价值\n" +
    "2026-12-01,单只款,8000,160,64,192\n"
  let google = "Day,Campaign,Impr.,Clicks,Cost,Conversions value\n" +
    "2026-12-01,单只款,5000,90,40,120\n"
  let merged = merge_csvs([meta, tiktok, google])
  assert_true(merged.contains("Meta · 单只款"))
  assert_true(merged.contains("TikTok · 单只款"))
  assert_true(merged.contains("Google · 单只款"))
  // The merged table summarises as three separate platform rows.
  let summary = summarize_csv(merged, Month)
  assert_eq(summary.groups.length(), 3)
  assert_eq(summary.skipped_rows, 0)
  let mut total_spend = 0.0
  for group in summary.groups {
    total_spend += group.spend
  }
  assert_true(total_spend == 194.0)
}

///|
test "normalize_csv keeps reported metric columns for validation" {
  let csv = "date,campaign,impressions,clicks,spend,revenue,ctr\n" +
    "2026-12-01,单只款,10000,250,90,360,9.9%\n"
  let normalized = normalize_csv(csv)
  assert_true(normalized.contains(",ctr,cpc,cpm,roas"))
  let report = validate_csv(normalized)
  assert_true(report.issues.any(fn(i) { i.kind == "metric_mismatch" }))
}
