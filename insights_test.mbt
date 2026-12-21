///|
fn demo_insights_csv() -> String {
  let mut csv = "date,campaign,impressions,clicks,spend,revenue,conversions\n"
  let days = [
    "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05",
    "2026-12-06",
  ]
  for day in days {
    csv += day + ",单只款,10000,250,90,360,12\n"
    csv += day + ",礼盒款,4000,80,50,0,0\n"
  }
  csv += "2026-12-01,双只款,6000,150,60,150,5\n"
  csv += "2026-12-02,双只款,6000,150,60,150,5\n"
  csv += "2026-12-03,双只款,6000,150,60,150,5\n"
  csv += "2026-12-04,双只款,6000,60,60,60,2\n"
  csv += "2026-12-05,双只款,6000,60,60,60,2\n"
  csv += "2026-12-06,双只款,6000,60,180,0,0\n"
  csv
}

///|
test "ranking orders by return and flags fatigue and no-return" {
  let insights = insights_csv(demo_insights_csv())
  assert_eq(insights.ranking.length(), 3)
  assert_eq(insights.ranking[0].group, "单只款")
  assert_eq(insights.ranking[0].rank_ctr, 1)
  assert_eq(insights.ranking[0].rank_roas, 1)
  assert_eq(insights.ranking[0].flags.length(), 0)
  assert_eq(insights.ranking[2].group, "礼盒款")
  let fatigued = insights.ranking[1]
  assert_eq(fatigued.group, "双只款")
  assert_true(
    fatigued.flags.any(fn(f) { f.contains("衰退预警") }),
  )
  let no_return = insights.ranking[2]
  assert_true(
    no_return.flags.any(fn(f) { f.contains("花钱无收入") }),
  )
  assert_true(
    no_return.flags.any(fn(f) { f.contains("花钱无加购") }),
  )
  let md = ranking_to_markdown(insights)
  assert_true(md.contains("| 1 | 单只款 |"))
  assert_true(md.contains("衰退预警"))
}

///|
test "burn alerts catch spend spike, cpc spike and no-return days" {
  let insights = insights_csv(demo_insights_csv())
  let kinds = insights.alerts.map(fn(a) { a.kind })
  assert_true(kinds.contains("spend_spike"))
  assert_true(kinds.contains("cpc_spike"))
  assert_true(kinds.contains("spend_no_return"))
  let spike = insights.alerts.filter(fn(a) { a.kind == "spend_spike" })[0]
  assert_eq(spike.group, "双只款")
  assert_eq(spike.date, "2026-12-06")
  assert_true(spike.message.contains("花费翻倍"))
  let md = alerts_to_markdown(insights)
  assert_true(md.contains("烧钱报警"))
  assert_true(md.contains("只花钱不出单"))
}

///|
test "stable data produces no alerts and no flags" {
  let csv =
    "date,campaign,impressions,clicks,spend,revenue,conversions\n" +
    "2026-12-01,单只款,10000,250,90,360,12\n" +
    "2026-12-02,单只款,10000,250,92,368,12\n" +
    "2026-12-03,单只款,10000,250,88,352,12\n" +
    "2026-12-04,单只款,10000,250,91,364,12\n"
  let insights = insights_csv(csv)
  assert_eq(insights.alerts.length(), 0)
  assert_eq(insights.ranking[0].flags.length(), 0)
  assert_true(alerts_to_markdown(insights).contains("暂无报警"))
}

///|
test "insights work on a merged multi-platform table" {
  let meta =
    "Reporting starts,Campaign name,Impressions,Link clicks,Amount spent (USD),Purchase conversion value\n" +
    "2026-12-01,单只款,10000,250,90,360\n" +
    "2026-12-02,单只款,10000,250,90,360\n"
  let tiktok =
    "日期,广告计划名称,展示次数,点击次数,消耗金额,转化价值\n" +
    "2026-12-01,单只款,8000,80,80,0\n" +
    "2026-12-02,单只款,8000,80,80,0\n"
  let insights = insights_csv(merge_csvs([meta, tiktok]))
  assert_eq(insights.ranking.length(), 2)
  assert_eq(insights.ranking[0].group, "Meta · 单只款")
  assert_true(
    insights.ranking[1].flags.any(fn(f) { f.contains("花钱无收入") }),
  )
  let json = insights_to_json(insights)
  assert_true(json.contains("\"alerts\""))
  assert_true(json.contains("\"rank_roas\":1"))
}

///|
test "small samples are marked 数据不足 instead of judged" {
  let csv =
    "date,campaign,impressions,clicks,spend,revenue,conversions\n" +
    "2026-12-01,新素材,300,9,30,0,0\n" +
    "2026-12-02,新素材,300,3,30,0,0\n" +
    "2026-12-01,主力款,20000,500,180,720,24\n" +
    "2026-12-02,主力款,20000,500,180,720,24\n"
  let insights = insights_csv(csv)
  let small = insights.ranking.filter(fn(e) { e.group == "新素材" })[0]
  assert_true(small.flags.any(fn(f) { f.contains("数据不足") }))
  assert_true(!small.flags.any(fn(f) { f.contains("衰退") }))
  assert_true(!small.flags.any(fn(f) { f.contains("花钱无") }))
}

///|
test "alert thresholds are relative to the account, not fixed amounts" {
  // A tiny account: doubling from 2 to 4 is below its own average
  // day once the main group is counted, so no burn alert fires.
  let csv =
    "date,campaign,impressions,clicks,spend,revenue,conversions\n" +
    "2026-12-01,小测试,2000,50,2,8,1\n" +
    "2026-12-02,小测试,2000,50,4,16,2\n" +
    "2026-12-01,主力款,20000,500,180,720,24\n" +
    "2026-12-02,主力款,20000,500,180,720,24\n"
  let insights = insights_csv(csv)
  assert_true(
    !insights.alerts.any(fn(a) { a.kind == "spend_spike" }),
  )
}

///|
test "professional gates: small base, single zero day, gaps, small sample rank" {
  // Small base doubling (5 -> 15) beside a large main group: no spike.
  // Single zero-return day: attribution delay, no burn alert.
  // Non-adjacent days are never compared as yesterday/today.
  let csv =
    "date,campaign,impressions,clicks,spend,revenue,conversions\n" +
    "2026-12-01,小测试,2000,50,5,20,2\n" +
    "2026-12-02,小测试,2000,50,15,0,0\n" +
    "2026-12-01,主力款,20000,500,500,2000,50\n" +
    "2026-12-02,主力款,20000,500,500,2000,50\n" +
    "2026-12-05,主力款,20000,500,1500,6000,150\n"
  let insights = insights_csv(csv)
  assert_true(!insights.alerts.any(fn(a) { a.kind == "spend_spike" }))
  assert_true(!insights.alerts.any(fn(a) { a.kind == "spend_no_return" }))
  // Revenue zero but conversions present is not no-return.
  let csv2 =
    "date,campaign,impressions,clicks,spend,revenue,conversions\n" +
    "2026-12-01,归因中,10000,250,200,0,10\n" +
    "2026-12-02,归因中,10000,250,200,0,10\n" +
    "2026-12-03,归因中,10000,250,200,0,10\n"
  assert_true(
    !insights_csv(csv2).alerts.any(fn(a) { a.kind == "spend_no_return" }),
  )
  // A tiny group with a flattering ratio never outranks a proven one.
  let csv3 =
    "date,campaign,impressions,clicks,spend,revenue,conversions\n" +
    "2026-12-01,新素材,300,15,10,200,2\n" +
    "2026-12-01,主力款,20000,500,180,720,24\n" +
    "2026-12-02,主力款,20000,500,180,720,24\n"
  assert_eq(insights_csv(csv3).ranking[0].group, "主力款")
}
