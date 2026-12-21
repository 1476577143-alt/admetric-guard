///|
test "report_to_json: structure and escaping" {
  let report : Report = {
    total_rows: 1,
    issues: [
      {
        row: 2,
        kind: "metric_mismatch",
        field: "ctr",
        reported: "3.0%",
        computed: "0.025",
        message: "ctr \"off\"",
      },
    ],
  }
  assert_eq(
    report_to_json(report),
    "{\"total_rows\":1,\"issue_count\":1,\"issues\":[{\"row\":2," +
    "\"kind\":\"metric_mismatch\",\"field\":\"ctr\"," +
    "\"reported\":\"3.0%\",\"computed\":\"0.025\"," +
    "\"message\":\"ctr \\\"off\\\"\"}]}",
  )
}

///|
test "report_summary: counts and issue lines" {
  let report = validate_csv(
    "date,impressions,clicks,spend\n2026-12-01,0,7,5\n",
  )
  assert_eq(
    report_summary(report),
    "checked 1 rows, 1 issue(s)\n" +
    "row 2 [clicks_without_impressions] " +
    "clicks reported with zero impressions",
  )
}
