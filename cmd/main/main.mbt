///|
/// Demo entry point: burn alerts and creative ranking first (the
/// decisions), then weekly / monthly / quarterly / yearly
/// summaries, on a built-in week of data (examples/insights-sample.csv):
/// 单只款 stable, 双只款 tiring out then spending triple with no
/// return, 礼盒款 spending every day with no revenue.
/// Run with `moon run cmd/main` from the project root.
fn main {
  let demo =
    "date,campaign,impressions,clicks,spend,revenue,conversions\n" +
    "2026-12-01,单只款,10000,250,90,360,12\n" +
    "2026-12-01,双只款,6000,150,60,150,5\n" +
    "2026-12-01,礼盒款,4000,80,50,0,0\n" +
    "2026-12-02,单只款,10000,250,90,360,12\n" +
    "2026-12-02,双只款,6000,150,60,150,5\n" +
    "2026-12-02,礼盒款,4000,80,50,0,0\n" +
    "2026-12-03,单只款,10000,250,90,360,12\n" +
    "2026-12-03,双只款,6000,150,60,150,5\n" +
    "2026-12-03,礼盒款,4000,80,50,0,0\n" +
    "2026-12-04,单只款,10000,250,90,360,12\n" +
    "2026-12-04,双只款,6000,60,60,60,2\n" +
    "2026-12-04,礼盒款,4000,80,50,0,0\n" +
    "2026-12-05,单只款,10000,250,90,360,12\n" +
    "2026-12-05,双只款,6000,60,60,60,2\n" +
    "2026-12-05,礼盒款,4000,80,50,0,0\n" +
    "2026-12-06,单只款,10000,250,90,360,12\n" +
    "2026-12-06,双只款,6000,60,180,0,0\n" +
    "2026-12-06,礼盒款,4000,80,50,0,0\n"
  let insights = @lib.insights_csv(demo)
  println("== 烧钱报警 ==")
  println(@lib.alerts_to_markdown(insights))
  println("\n== 素材/广告组排行榜 ==")
  println(@lib.ranking_to_markdown(insights))
  for granularity in [@lib.Week, @lib.Month, @lib.Quarter, @lib.Year] {
    let summary = @lib.summarize_csv(demo, granularity)
    println("\n== " + @lib.granularity_label(granularity) + "汇总 ==")
    println(@lib.summary_to_markdown(summary))
  }
}
