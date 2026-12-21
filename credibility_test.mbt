///|
test "overview separates attributed revenue, store sales and MER" {
  let meta =
    "Reporting starts,Campaign name,Impressions,Link clicks,Amount spent (USD),Purchases,Purchase conversion value\n" +
    "2026-12-01,Single,20000,500,50,1,500\n"
  let google =
    "Day,Campaign,Impr.,Clicks,Cost,Conversions,Conv. value\n" +
    "2026-12-01,Search,5000,200,30,1,500\n"
  let shopify =
    "Day,Session campaign,Online store sessions,Orders,Total sales,Average order value\n" +
    "2026-12-01,winter-sale,2000,1,500,500\n"
  let json = analyze_csvs_json(
    meta + "\n@@@ADMETRIC_FILE@@@\n" + google + "\n@@@ADMETRIC_FILE@@@\n" +
    shopify,
  )
  // Ad spend 80, attributed 1000 (double-claimed), store 500, MER 6.25.
  assert_true(json.contains("\"ad_spend\":80"))
  assert_true(json.contains("\"attributed_revenue\":1000"))
  assert_true(json.contains("\"store_sales\":500"))
  assert_true(json.contains("\"mer\":6.25"))
  assert_true(json.contains("可能重复归因"))
  // Without store data MER is null, never invented.
  let no_store = analyze_csv_json(meta)
  assert_true(no_store.contains("\"mer\":null"))
  assert_true(no_store.contains("无店铺数据时无法计算 MER"))
}

///|
test "duplicate import: exact rows deduped, overlap rows warned" {
  let meta =
    "Reporting starts,Campaign name,Impressions,Link clicks,Amount spent (USD),Purchase conversion value\n" +
    "2026-12-01,Single,20000,500,50,500\n"
  let twice = analyze_csvs_json(meta + "\n@@@ADMETRIC_FILE@@@\n" + meta)
  assert_true(twice.contains("\"removed_exact\":1"))
  assert_true(twice.contains("\"ad_spend\":50"))
  // Same platform+group+date, different numbers: kept but warned.
  let overlap =
    "date,campaign,impressions,clicks,spend,revenue\n" +
    "2026-12-01,单只款,10000,250,90,360\n" +
    "2026-12-01,单只款,9000,200,80,300\n"
  let json = analyze_csv_json(overlap)
  assert_true(json.contains("\"removed_exact\":0"))
  assert_true(json.contains("请核对是否重复累计"))
}

///|
test "meta ranks by purchase roas, cart rate is auxiliary only" {
  let csv =
    "Reporting starts,Campaign name,Impressions,Link clicks,Amount spent (USD),Adds to cart,Checkouts initiated,Purchases,Purchase conversion value\n" +
    "2026-12-01,HighCartRate,20000,500,200,10,8,5,400\n" +
    "2026-12-02,HighCartRate,20000,500,200,10,8,5,400\n" +
    "2026-12-01,HighRoas,20000,500,200,100,60,20,1600\n" +
    "2026-12-02,HighRoas,20000,500,200,100,60,20,1600\n"
  let insights = insights_csv(csv)
  assert_eq(insights.ranking[0].group, "HighRoas")
  let md = ranking_to_markdown(insights)
  assert_true(md.contains("Purchase ROAS 8.00"))
  assert_true(md.contains("Cost per Purchase 10.00"))
  assert_true(md.contains("加购到购买率(辅助,事件计数)"))
}

///|
test "tiktok uses 6s views, never a default 3s standard" {
  let csv =
    "Date,Campaign name,Impressions,Clicks,Cost,Conversions,Total conversion value,Video views,6-second video views,Video completions\n" +
    "2026-12-01,Creative A,30000,600,180,30,900,25000,10000,5000\n" +
    "2026-12-02,Creative A,30000,600,180,30,900,25000,10000,5000\n" +
    "2026-12-03,Creative A,30000,600,180,30,900,25000,10000,5000\n" +
    "2026-12-04,Creative A,30000,600,180,30,900,25000,10000,5000\n" +
    "2026-12-05,Creative A,30000,600,180,30,900,25000,4000,2000\n" +
    "2026-12-06,Creative A,30000,600,180,30,900,25000,4000,2000\n" +
    "2026-12-07,Creative A,30000,600,180,30,900,25000,4000,2000\n" +
    "2026-12-08,Creative A,30000,600,180,30,900,25000,4000,2000\n"
  let insights = insights_csv(csv)
  assert_true(
    insights.ranking[0].flags.any(fn(f) { f.contains("6秒播放率") }),
  )
  assert_true(
    !insights.ranking[0].flags.any(fn(f) { f.contains("3秒播放率") }),
  )
  assert_true(ranking_to_markdown(insights).contains("6秒播放率"))
}

///|
test "xiaohongshu interaction rate does not double-count favourites" {
  let csv =
    "日期,计划名称,展现量,笔记点击量,消费,互动量,收藏数,私信开口数,转化量,成交金额\n" +
    "2026-12-01,种草笔记A,20000,800,240,600,300,40,24,720\n" +
    "2026-12-02,种草笔记A,20000,800,240,600,300,40,24,720\n"
  let insights = insights_csv(csv)
  // 1200 interactions / 40000 impressions = 3.00%, not (1200+600)/40000.
  assert_true(ranking_to_markdown(insights).contains("互动率（收藏单列） 3.00%"))
  assert_true(ranking_to_markdown(insights).contains("收藏 600（不与互动相加）"))
}

///|
test "target cpa grades burn alerts by multiples consumed" {
  let csv =
    "date,campaign,impressions,clicks,spend,revenue,conversions\n" +
    "2026-12-01,单只款,10000,250,90,360,12\n" +
    "2026-12-02,单只款,10000,250,90,360,12\n" +
    "2026-12-01,礼盒款,4000,80,160,0,0\n"
  // Target CPA 50: 160 spent with zero return = 3.2x -> urgent,
  // even on a single day. Without a target the same day stays
  // under observation (attribution delay / baseline rule).
  let with_target = insights_csv_with_targets(csv, 50.0, 3.0)
  assert_true(
    with_target.alerts.any(fn(a) {
      a.message.contains("目标CPA") && a.message.contains("3.2 倍") &&
      a.message.contains("紧急")
    }),
  )
  let without = insights_csv(csv)
  assert_true(
    !without.alerts.any(fn(a) { a.group == "礼盒款" }),
  )
  // Target ROAS flag on the ranking.
  let low_roas =
    "date,campaign,impressions,clicks,spend,revenue,conversions\n" +
    "2026-12-01,单只款,10000,250,200,360,12\n" +
    "2026-12-02,单只款,10000,250,200,360,12\n"
  let flagged = insights_csv_with_targets(low_roas, 0.0, 3.0)
  assert_true(
    flagged.ranking[0].flags.any(fn(f) { f.contains("低于目标ROAS") }),
  )
}

///|
test "google declares search scope, shopify metric renamed" {
  assert_true(platform_profile("Google Ads").focus.contains("完整支持 Search"))
  assert_true(platform_profile("Google Ads").focus.contains("基础汇总"))
  assert_true(platform_profile("Shopify").focus.contains("订单数/会话数"))
  assert_true(platform_profile("Shopify").focus.contains("不等同"))
}
