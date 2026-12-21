///|
fn summary_kinds(report : SummaryReport) -> Array[String] {
  report.issues.map(fn(i) { i.kind })
}

///|
test "summarize_csv: weekly totals per group over multiple days" {
  // 2026-12-01 is a Tuesday, 2026-12-06 a Sunday: same Monday-week.
  let csv =
    "date,campaign,impressions,clicks,spend,revenue\n" +
    "2026-12-01,单只款,10000,250,90,360\n" +
    "2026-12-02,双只款,5000,100,50,100\n" +
    "2026-12-06,单只款,8000,160,64,192\n"
  let report = summarize_csv(csv, Week)
  assert_eq(report.groups.length(), 2)
  assert_eq(report.skipped_rows, 0)
  assert_eq(report.issues.length(), 0)
  // Sorted by period, then group name.
  let single = report.groups[0]
  assert_eq(single.period, "2026-11-30起一周")
  assert_eq(single.group, "单只款")
  assert_eq(single.impressions, 18000.0)
  assert_eq(single.clicks, 410.0)
  assert_eq(single.spend, 154.0)
  assert_eq(single.revenue, 552.0)
  let metrics = group_metrics(single)
  assert_eq(metrics.ctr, Some(410.0 / 18000.0))
  assert_eq(metrics.cpc, Some(154.0 / 410.0))
  assert_eq(metrics.roas, Some(552.0 / 154.0))
}

///|
test "summarize_csv: empty and impossible rows are skipped, not totalled" {
  let csv =
    "date,ad_group,impressions,clicks,spend,revenue\n" +
    "2026-12-01,A组,1000,20,10,40\n" +
    "2026-12-02,A组,,20,10,40\n" +
    "2026-12-03,A组,0,5,10,0\n" +
    "2026-12-04,,2000,40,20,80\n"
  let report = summarize_csv(csv, Week)
  assert_eq(report.skipped_rows, 2)
  assert_eq(
    summary_kinds(report),
    ["missing_value", "clicks_without_impressions", "missing_value"],
  )
  assert_eq(report.groups.length(), 2)
  assert_eq(report.groups[0].group, "A组")
  assert_eq(report.groups[0].impressions, 1000.0)
  assert_eq(report.groups[1].group, "未命名广告组")
  assert_eq(report.groups[1].spend, 20.0)
}

///|
test "summarize_csv: cross-week boundary splits buckets" {
  // 2026-12-06 Sunday vs 2026-12-07 Monday.
  let csv =
    "date,campaign,impressions,clicks,spend\n" +
    "2026-12-06,A组,1000,10,5\n" +
    "2026-12-07,A组,2000,20,10\n"
  let report = summarize_csv(csv, Week)
  assert_eq(report.groups.length(), 2)
  assert_eq(report.groups[0].period, "2026-11-30起一周")
  assert_eq(report.groups[1].period, "2026-12-07起一周")
  assert_eq(report.groups[1].impressions, 2000.0)
}

///|
test "summarize_csv: cross-month and cross-quarter boundaries" {
  let csv =
    "date,campaign,impressions,clicks,spend,revenue\n" +
    "2026-09-30,A组,1000,10,5,20\n" +
    "2026-10-01,A组,2000,20,10,40\n" +
    "2026-11-15,A组,3000,30,15,60\n"
  let monthly = summarize_csv(csv, Month)
  assert_eq(monthly.groups.length(), 3)
  assert_eq(monthly.groups[0].period, "2026-09")
  assert_eq(monthly.groups[1].period, "2026-10")
  assert_eq(monthly.groups[2].period, "2026-11")
  let quarterly = summarize_csv(csv, Quarter)
  assert_eq(quarterly.groups.length(), 2)
  assert_eq(quarterly.groups[0].period, "2026-Q3")
  assert_eq(quarterly.groups[0].impressions, 1000.0)
  assert_eq(quarterly.groups[1].period, "2026-Q4")
  assert_eq(quarterly.groups[1].impressions, 5000.0)
  assert_eq(quarterly.groups[1].revenue, 100.0)
}

///|
test "summarize_csv: cross-year boundary, week stays together" {
  // 2026-12-31 Thursday and 2027-01-01 Friday share one Monday-week
  // but belong to different years / quarters / months.
  let csv =
    "date,campaign,impressions,clicks,spend,revenue\n" +
    "2026-12-31,A组,1000,10,5,20\n" +
    "2027-01-01,A组,3000,30,15,60\n"
  let yearly = summarize_csv(csv, Year)
  assert_eq(yearly.groups.length(), 2)
  assert_eq(yearly.groups[0].period, "2026")
  assert_eq(yearly.groups[1].period, "2027")
  assert_eq(yearly.groups[1].clicks, 30.0)
  let weekly = summarize_csv(csv, Week)
  assert_eq(weekly.groups.length(), 1)
  assert_eq(weekly.groups[0].period, "2026-12-28起一周")
  assert_eq(weekly.groups[0].impressions, 4000.0)
}

///|
test "summarize_csv: chinese headers and duplicate group-date flag" {
  let csv =
    "日期,广告组,展示量,点击量,花费,收入\n" +
    "2026-12-01,单只款,1000,25,9,36\n" +
    "2026-12-01,单只款,1000,25,9,36\n" +
    "2026-12-01,双只款,2000,40,20,50\n"
  let report = summarize_csv(csv, Month)
  assert_eq(report.groups.length(), 2)
  assert_eq(summary_kinds(report), ["duplicate_group_date"])
  assert_eq(report.groups[0].impressions, 2000.0)
}

///|
test "summary_to_markdown: paste-ready table with totals and issues" {
  let csv =
    "date,campaign,impressions,clicks,spend,revenue\n" +
    "2026-12-01,单只款,10000,250,90,360\n" +
    "2026-12-02,单只款,,160,64,192\n"
  let md = summary_to_markdown(summarize_csv(csv, Week))
  assert_true(md.contains("| 2026-11-30起一周 | 单只款 | 10000 | 250 | 90.00 | 360.00 | 2.50% | 0.36 | 9.00 | 4.00 |"))
  assert_true(md.contains("| 合计 |  | 10000 | 250 | 90.00 | 360.00 | 2.50% | 0.36 | 9.00 | 4.00 |"))
  assert_true(md.contains("1 行数据有问题，未计入汇总"))
  assert_true(md.contains("missing_value"))
}

///|
test "summary_to_json: granularity, metrics and null denominators" {
  let csv =
    "date,campaign,impressions,clicks,spend,revenue\n" +
    "2026-12-01,A组,0,0,0,0\n"
  let json = summary_to_json(summarize_csv(csv, Quarter))
  assert_true(json.contains("\"granularity\":\"quarter\""))
  assert_true(json.contains("\"period\":\"2026-Q4\""))
  assert_true(json.contains("\"ctr\":null"))
  assert_true(json.contains("\"skipped_rows\":0"))
}
