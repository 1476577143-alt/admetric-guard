///|
test "detect_platform recognises domestic traffic and e-commerce exports" {
  let cases : Array[(String, String)] = [
    (
      "日期,计划名称,展示次数,商品点击次数,消耗金额,成交订单数,成交金额,支付ROI\n2026-12-01,直播间A,20000,600,300,30,900,3.0\n",
      "巨量千川",
    ),
    (
      "日期,广告计划名称,展示数,点击数,消耗,转化数,视频播放量,3秒播放量\n2026-12-01,素材A,20000,500,250,25,18000,9000\n",
      "巨量引擎",
    ),
    (
      "日期,广告计划名称,曝光量,封面点击量,消耗,转化量,直播观看人数\n2026-12-01,直播间A,30000,900,270,27,12000\n",
      "磁力引擎",
    ),
    (
      "日期,广告名称,曝光量,点击量,花费,转化量,千次曝光价格\n2026-12-01,朋友圈A,50000,500,250,25,5\n",
      "腾讯广告",
    ),
    (
      "日期,计划名称,展现量,笔记点击量,消费,互动量,收藏数,私信开口数\n2026-12-01,种草笔记A,20000,800,240,600,300,40\n",
      "小红书聚光",
    ),
    (
      "日期,推广计划,关键词,展现量,点击量,消费,转化量\n2026-12-01,品牌计划,摇表器,10000,300,150,30\n",
      "百度营销",
    ),
    (
      "日期,计划名称,展现量,点击量,花费,成交金额,成交笔数,投入产出比,加购数,收藏宝贝数\n2026-12-01,单只款推广,20000,600,300,1200,40,4.0,120,60\n",
      "淘宝万相台",
    ),
    (
      "日期,计划名称,展现量,点击量,花费,成交金额,成交订单量,投产比\n2026-12-01,京东单只款,15000,450,270,1080,36,4.0\n",
      "京东京准通",
    ),
    (
      "日期,推广计划名称,曝光量,点击量,花费,平均点击花费,交易额,成交笔数,投入产出比\n2026-12-01,拼多多单只款,25000,750,300,0.4,900,60,3.0\n",
      "拼多多",
    ),
  ]
  for (csv, expected) in cases {
    assert_eq(detect_platform(csv), expected)
    assert_eq(detect_currency(csv, expected), "CNY")
  }
}

///|
test "detect_platform recognises overseas traffic, e-commerce and Shopify" {
  let cases : Array[(String, String)] = [
    (
      "Date,Campaign Name,Impressions,Clicks,Spend,7 Day Total Sales,7 Day Total Orders (#),Total Advertising Cost of Sales (ACOS)\n2026-12-01,Single,20000,400,200,800,20,25%\n",
      "Amazon Ads",
    ),
    (
      "Date,Ad Name,Impression,Clicks,Expense,GMV,Orders,Add to Cart\n2026-12-01,Single SG,15000,450,90,360,30,90\n",
      "Shopee Ads",
    ),
    (
      "Date,Sponsored Campaign,Impressions,Clicks,Spend,Revenue,Orders\n2026-12-01,Single MY,12000,360,72,288,24\n",
      "Lazada Sponsored",
    ),
    (
      "Day,Session campaign,Online store sessions,Orders,Total sales,Average order value\n2026-12-01,winter-sale,2000,40,1200,30\n",
      "Shopify",
    ),
    (
      "Date,Campaign name,Impressions,Clicks,Cost,Conversions,Total conversion value,Video views,6-second video views\n2026-12-01,Creative A,30000,600,180,30,900,25000,10000\n",
      "TikTok Ads",
    ),
  ]
  for (csv, expected) in cases {
    assert_eq(detect_platform(csv), expected)
    assert_eq(detect_currency(csv, expected), "USD")
  }
  assert_eq(supported_platforms().length(), 16)
}

///|
test "each platform has its own focus and primary metric" {
  let focuses = supported_platforms().map(fn(name) {
    platform_profile(name).focus
  })
  // No two platforms share the same analysis wording.
  let mut i = 0
  while i < focuses.length() {
    let mut j = i + 1
    while j < focuses.length() {
      assert_true(focuses[i] != focuses[j])
      j += 1
    }
    i += 1
  }
  assert_eq(platform_profile("巨量千川").primary_metric, "deal_cost")
  assert_eq(platform_profile("小红书聚光").primary_metric, "interaction_rate")
  assert_eq(platform_profile("Amazon Ads").primary_metric, "acos")
  assert_eq(platform_profile("Shopify").primary_metric, "orders_per_session")
  assert_eq(platform_profile("Meta").primary_metric, "purchase_roas")
}

///|
test "qianchuan ranks by deal cost and flags spend without deals" {
  let csv =
    "日期,计划名称,展示次数,商品点击次数,消耗金额,成交订单数,成交金额,支付ROI\n" +
    "2026-12-01,直播间A,20000,600,300,30,900,3.0\n" +
    "2026-12-02,直播间A,20000,600,300,30,900,3.0\n" +
    "2026-12-01,短视频B,10000,200,200,0,0,0\n" +
    "2026-12-02,短视频B,10000,200,200,0,0,0\n"
  let insights = insights_csv(csv)
  assert_eq(insights.platforms.length(), 1)
  assert_eq(insights.platforms[0].platform, "巨量千川")
  assert_eq(insights.platforms[0].currency, "CNY")
  assert_eq(insights.ranking[0].group, "直播间A")
  assert_true(
    insights.ranking[1].flags.any(fn(f) { f.contains("花钱无成交") }),
  )
  assert_true(ranking_to_markdown(insights).contains("成交成本 10.00"))
}

///|
test "xiaohongshu judges interactions and seeding, not just clicks" {
  let csv =
    "日期,计划名称,展现量,笔记点击量,消费,互动量,收藏数,私信开口数,转化量,成交金额\n" +
    "2026-12-01,种草笔记A,20000,800,240,600,300,40,24,720\n" +
    "2026-12-02,种草笔记A,20000,800,240,600,300,40,24,720\n" +
    "2026-12-01,种草笔记B,20000,400,200,0,0,0,0,0\n" +
    "2026-12-02,种草笔记B,20000,400,200,0,0,0,0,0\n"
  let insights = insights_csv(csv)
  assert_eq(insights.ranking[0].group, "种草笔记A")
  assert_true(
    insights.ranking[1].flags.any(fn(f) { f.contains("花钱无互动收藏") }),
  )
  assert_true(ranking_to_markdown(insights).contains("互动率（收藏单列）"))
}

///|
test "search platforms rank keywords and flag expensive no-conversion words" {
  let csv =
    "日期,推广计划,关键词,展现量,点击量,消费,转化量,成交金额\n" +
    "2026-12-01,品牌计划,摇表器,10000,300,150,30,900\n" +
    "2026-12-02,品牌计划,摇表器,10000,300,150,30,900\n" +
    "2026-12-01,竞品计划,手表盒,10000,200,200,0,0\n" +
    "2026-12-02,竞品计划,手表盒,10000,200,200,0,0\n"
  let insights = insights_csv(csv)
  assert_eq(insights.ranking[0].group, "摇表器")
  assert_true(
    insights.ranking[1].flags.any(fn(f) { f.contains("贵词无转化") }),
  )
  assert_true(ranking_to_markdown(insights).contains("关键词转化率"))
}

///|
test "e-commerce platforms rank by return and flag cart without deals" {
  let csv =
    "日期,计划名称,展现量,点击量,花费,成交金额,成交笔数,投入产出比,加购数,收藏宝贝数\n" +
    "2026-12-01,单只款推广,20000,600,300,1200,40,4.0,120,60\n" +
    "2026-12-02,单只款推广,20000,600,300,1200,40,4.0,120,60\n" +
    "2026-12-01,礼盒款推广,10000,200,200,0,0,0,50,20\n" +
    "2026-12-02,礼盒款推广,10000,200,200,0,0,0,50,20\n"
  let insights = insights_csv(csv)
  assert_eq(insights.platforms[0].platform, "淘宝万相台")
  assert_eq(insights.ranking[0].group, "单只款推广")
  assert_true(
    insights.ranking[1].flags.any(fn(f) { f.contains("加购收藏没转成交") }),
  )
  assert_true(ranking_to_markdown(insights).contains("投入产出比 4.00"))
}

///|
test "meta flags the funnel break, amazon flags sales share" {
  let meta =
    "Reporting starts,Campaign name,Impressions,Link clicks,Amount spent (USD),Adds to cart,Checkouts initiated,Purchases,Purchase conversion value\n" +
    "2026-12-01,Single,20000,500,200,100,0,0,0\n" +
    "2026-12-02,Single,20000,500,200,100,0,0,0\n"
  let meta_insights = insights_csv(meta)
  assert_true(
    meta_insights.ranking[0].flags.any(fn(f) { f.contains("事件漏斗提示") && f.contains("未必同一批用户") }),
  )
  let amazon =
    "Date,Campaign Name,Impressions,Clicks,Spend,7 Day Total Sales,7 Day Total Orders (#),Total Advertising Cost of Sales (ACOS)\n" +
    "2026-12-01,Single Winder,20000,400,200,800,20,25%\n" +
    "2026-12-02,Single Winder,20000,400,200,800,20,25%\n" +
    "2026-12-01,Gift Box,10000,200,200,200,4,100%\n" +
    "2026-12-02,Gift Box,10000,200,200,200,4,100%\n"
  let amazon_insights = insights_csv(amazon)
  // Lower ACOS ranks first on Amazon.
  assert_eq(amazon_insights.ranking[0].group, "Single Winder")
  assert_true(
    amazon_insights.ranking[1].flags.any(fn(f) {
      f.contains("ACOS 高于 50% 参考线")
    }),
  )
  assert_true(
    ranking_to_markdown(amazon_insights).contains("广告销售占比ACOS 25.00%"),
  )
}

///|
test "shopify watches order conversion and order drops, not ad spend" {
  let csv =
    "Day,Session campaign,Online store sessions,Orders,Total sales,Average order value\n" +
    "2026-12-01,winter-sale,2000,40,1200,30\n" +
    "2026-12-02,winter-sale,2000,40,1200,30\n" +
    "2026-12-03,winter-sale,2000,10,300,30\n"
  let insights = insights_csv(csv)
  assert_eq(insights.platforms[0].platform, "Shopify")
  assert_true(insights.alerts.any(fn(a) { a.kind == "orders_drop" }))
  assert_true(ranking_to_markdown(insights).contains("订单数/会话数"))
}

///|
test "merged CNY and USD platforms stay separate, totals never mix" {
  let qianchuan =
    "日期,计划名称,展示次数,商品点击次数,消耗金额,成交订单数,成交金额,支付ROI\n" +
    "2026-12-01,直播间A,20000,600,300,30,900,3.0\n"
  let meta =
    "Reporting starts,Campaign name,Impressions,Link clicks,Amount spent (USD),Purchases,Purchase conversion value\n" +
    "2026-12-01,Single,10000,250,90,12,360\n"
  let merged = merge_csvs([qianchuan, meta])
  let insights = insights_csv(merged)
  assert_eq(insights.platforms.length(), 2)
  assert_eq(insights.platforms[0].currency, "CNY")
  assert_eq(insights.platforms[1].currency, "USD")
  let summary = summarize_csv(merged, Month)
  let md = summary_to_markdown(summary)
  assert_true(md.contains("合计（CNY）"))
  assert_true(md.contains("合计（USD）"))
  assert_true(md.contains("人民币与美元分开合计，不混算"))
  let json = analyze_csvs_json(
    qianchuan + "\n@@@ADMETRIC_FILE@@@\n" + meta,
  )
  assert_true(json.contains("\"platforms\""))
  assert_true(json.contains("巨量千川"))
  assert_true(json.contains("\"currency\":\"CNY\""))
  assert_true(json.contains("\"currency\":\"USD\""))
}
