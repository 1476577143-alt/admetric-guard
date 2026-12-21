///|
/// Demo entry point: validates a small built-in sample report (the same
/// data as examples/sample.csv) and prints the summary plus JSON.
/// Run with `moon run cmd/main` from the project root.
fn main {
  let sample =
    "date,impressions,clicks,spend,revenue,ctr,cpc,cpm,roas\n" +
    "2026-12-01,10000,250,90,360,2.5%,0.36,9,4\n" +
    "2026-12-02,8000,160,64,192,2.4%,0.4,8,3\n" +
    "2026-12-04,0,12,30,0,0%,2.5,0,0\n"
  let report = @lib.validate_csv(sample)
  println(@lib.report_summary(report))
  println(@lib.report_to_json(report))
}
