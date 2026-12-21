///|
/// Demo entry point. Part 1 validates a small built-in sample report
/// (the same data as examples/sample.csv). Part 2 aggregates a
/// multi-group week of data (examples/weekly-sample.csv) into
/// weekly / monthly / quarterly / yearly summaries.
/// Run with `moon run cmd/main` from the project root.
fn main {
  let sample =
    "date,impressions,clicks,spend,revenue,ctr,cpc,cpm,roas\n" +
    "2026-12-01,10000,250,90,360,2.5%,0.36,9,4\n" +
    "2026-12-02,8000,160,64,192,2.4%,0.4,8,3\n" +
    "2026-12-04,0,12,30,0,0%,2.5,0,0\n"
  let report = @lib.validate_csv(sample)
  println("== 数据质检 ==")
  println(@lib.report_summary(report))
  println(@lib.report_to_json(report))
  let weekly =
    "date,campaign,impressions,clicks,spend,revenue\n" +
    "2026-12-01,单只款,10000,250,90,360\n" +
    "2026-12-01,双只款,6000,120,60,150\n" +
    "2026-12-02,单只款,8000,160,64,192\n" +
    "2026-12-02,双只款,5000,100,50,100\n" +
    "2026-12-03,单只款,9000,225,81,324\n" +
    "2026-12-03,双只款,,90,45,90\n" +
    "2026-12-06,单只款,12000,360,108,540\n" +
    "2026-12-06,双只款,7000,175,70,245\n"
  for granularity in [@lib.Week, @lib.Month, @lib.Quarter, @lib.Year] {
    let summary = @lib.summarize_csv(weekly, granularity)
    println("\n== " + @lib.granularity_label(granularity) + "汇总 ==")
    println(@lib.summary_to_markdown(summary))
  }
  println("\n== 周报汇总 JSON ==")
  println(@lib.summary_to_json(@lib.summarize_csv(weekly, @lib.Week)))
}
