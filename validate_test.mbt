///|
fn kinds(report : Report) -> Array[String] {
  report.issues.map(fn(i) { i.kind })
}

///|
test "validate_csv: clean report has no issues" {
  let csv =
    "date,impressions,clicks,spend,revenue,ctr,cpc,cpm,roas\n" +
    "2026-12-01,10000,250,90,360,2.5%,0.36,9,4\n" +
    "2026-12-02,8000,160,64,192,2%,0.4,8,3\n"
  let report = validate_csv(csv)
  assert_eq(report.total_rows, 2)
  assert_eq(report.issues.length(), 0)
}

///|
test "validate_csv: metric mismatch beyond tolerance" {
  let csv =
    "date,impressions,clicks,spend,ctr\n" +
    "2026-12-01,10000,250,90,3.0%\n"
  let report = validate_csv(csv)
  assert_eq(kinds(report), ["metric_mismatch"])
  assert_eq(report.issues[0].row, 2)
  assert_eq(report.issues[0].computed, "0.025")
}

///|
test "validate_csv: missing, negative and impossible rows" {
  let csv =
    "date,impressions,clicks,spend\n" +
    "2026-12-01,,10,5\n" +
    "2026-12-02,100,-1,5\n" +
    "2026-12-03,0,7,5\n"
  let report = validate_csv(csv)
  assert_eq(
    kinds(report),
    ["missing_value", "negative_value", "clicks_without_impressions"],
  )
}

///|
test "validate_csv: duplicate dates and date gaps" {
  let csv =
    "date,impressions,clicks,spend\n" +
    "2026-12-01,100,5,10\n" +
    "2026-12-01,100,5,10\n" +
    "2026-12-05,100,5,10\n"
  let report = validate_csv(csv)
  assert_eq(kinds(report), ["duplicate_date", "date_gap"])
}

///|
test "validate_csv: missing required column" {
  let report = validate_csv("date,clicks\n2026-12-01,5\n")
  assert_eq(report.issues[0].kind, "missing_column")
  assert_eq(report.total_rows, 1)
}

///|
test "format_number" {
  assert_eq(format_number(0.025), "0.025")
  assert_eq(format_number(9.0), "9")
  assert_eq(format_number(0.36), "0.36")
  assert_eq(format_number(-1.5), "-1.5")
}
