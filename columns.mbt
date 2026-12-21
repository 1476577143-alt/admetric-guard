///|
/// Multi-platform column recognition and report merging.
///
/// Domestic and overseas platforms name the same numbers differently
/// ("Amount spent (USD)" vs "Cost" vs 消耗金额 vs 消费, "Link clicks"
/// vs 点击次数 vs 商品点击次数, ...). This module recognises the
/// common export headers of 巨量千川/巨量引擎/磁力引擎/腾讯广告/
/// 小红书聚光/百度营销/淘宝万相台/京东京准通/拼多多 and Meta/
/// TikTok Ads/Google Ads/Amazon Ads/Shopee Ads/Lazada Sponsored/
/// Shopify (plus generic Chinese/English headers) and rewrites any
/// of them into one canonical CSV carrying platform, currency,
/// category and the platform-specific counts (orders, add-to-cart,
/// favourites, interactions, video views, checkouts) that each
/// platform's own analysis needs. Unrecognised exports fall back to
/// the generic aliases. Several files merge into one canonical
/// table; campaign names are prefixed with their platform
/// ("Meta · 单只款") so identical names never silently merge, and
/// CNY and USD rows keep their own currency for separate totals.

///|
/// Canonical field -> recognised export headers. Matching ignores
/// case, spaces, underscores, hyphens, dots and parentheses, so
/// "Amount spent (USD)", "amount_spent" and "AmountSpent" all match.
fn column_aliases(field : String) -> Array[String] {
  match field {
    "date" =>
      [
        "date", "day", "reporting starts", "reporting start", "日期", "投放日期",
        "数据日期", "时间", "统计日期", "开始日期", "报表日期", "投放时间",
      ]
    "campaign" =>
      [
        "keyword", "search term", "search keyword", "关键词", "搜索词", "campaign", "campaign name", "ad group", "adgroup", "ad group name", "ad set name",
        "adset name", "group", "ad name", "product name", "session campaign",
        "sponsored campaign",
        "广告组", "广告组名称", "广告系列", "广告系列名称", "系列名称",
        "广告计划", "广告计划名称", "推广计划", "推广计划名称", "计划名称",
        "计划", "广告名称", "推广单元", "单元名称",
        "商品名称", "宝贝名称", "笔记标题", "直播间名称",
      ]
    "impressions" =>
      [
        "impressions", "impr", "impression", "sessions", "online store sessions",
        "展示", "展示量", "展示次数", "展示数", "展现量", "展现次数",
        "曝光", "曝光量", "曝光次数", "封面曝光量", "商品曝光量", "访客数",
      ]
    "clicks" =>
      [
        "clicks", "link clicks", "clicks all", "all clicks", "点击", "点击量",
        "点击次数", "点击数", "链接点击", "链接点击次数", "商品点击次数",
        "商品点击量", "笔记点击量", "封面点击量",
      ]
    "spend" =>
      [
        "spend", "cost", "amount spent", "amount spent usd", "amount spent cny",
        "total cost", "expense", "ad spend", "total spend", "花费", "消耗",
        "费用", "花费金额", "消耗金额", "总花费", "广告花费", "消费",
        "总消耗", "总消费", "广告消耗", "消耗元", "花费元", "消费元",
      ]
    "revenue" =>
      [
        "revenue", "conv value", "conversion value", "conversions value", "total conversion value",
        "purchase conversion value", "purchases conversion value", "gmv",
        "7 day total sales", "total sales", "sales amount", "收入", "转化价值",
        "购买转化价值", "总收入", "成交金额", "总成交金额", "交易额",
        "支付金额", "订单金额", "销售额",
      ]
    "conversions" =>
      [
        "conversions", "conversion", "purchases", "purchase", "转化", "转化次数",
        "转化量", "转化数", "购买", "购买次数", "支付订单数",
      ]
    "orders" =>
      [
        "orders", "total orders", "7 day total orders", "7 day total orders #",
        "成交订单数", "成交笔数", "成交订单量", "订单量", "订单数",
        "直播成交订单数", "支付成交订单数",
      ]
    "add_to_cart" =>
      [
        "add to cart", "adds to cart", "addtocart", "added to cart",
        "加购", "加购次数", "加购数", "加购量", "商品加购数", "加购物车数",
      ]
    "favorites" =>
      [
        "favorites", "favourites", "wishlist adds", "收藏", "收藏数",
        "收藏量", "收藏宝贝数", "商品收藏数",
      ]
    "interactions" =>
      [
        "interactions", "engagements", "post engagements", "互动量", "互动次数",
        "私信开口数", "私信数",
      ]
    "video_views" =>
      [
        "video views", "live views", "视频播放量", "播放量", "播放次数",
        "直播观看人数", "观看人数", "直播间观看人数",
      ]
    "video_2s" =>
      ["video_2s", "2-second video views", "2秒播放量", "2s播放量"]
    "video_3s" =>
      [
        "video_3s", "video 3s", "3-second video views",
        "video views at 3 seconds", "3秒播放量", "3s播放量", "3秒播放次数",
        "3秒完播量",
      ]
    "video_6s" =>
      ["video_6s", "6-second video views", "6秒播放量", "6s播放量"]
    "video_complete" =>
      [
        "video_complete", "video complete", "video completions",
        "100% video views", "完播量", "完播次数", "完播人数",
      ]
    "checkouts" =>
      [
        "checkouts", "checkouts initiated", "initiate checkout",
        "initiated checkouts", "发起结账", "结账次数", "发起结账次数",
      ]
    _ => []
  }
}

///|
/// Header comparison key: lowercased, with spaces and separators
/// removed. Chinese headers pass through unchanged.
fn header_key(s : String) -> String {
  let out = StringBuilder()
  for c in lower(trim_field(s)).to_array() {
    if c != ' ' &&
      c != '\t' &&
      c != '_' &&
      c != '-' &&
      c != '.' &&
      c != '(' &&
      c != ')' &&
      c != '（' &&
      c != '）' &&
      c != '%' &&
      c != '#' &&
      c != '/' {
      out.write_char(c)
    }
  }
  out.to_string()
}

///|
/// Index of a canonical field in a header row, or -1. This is the
/// single place column recognition happens; validator and summary
/// call it too, so every feature understands the same exports.
fn field_column(headers : Array[String], field : String) -> Int32 {
  // Alias priority beats column order: a search export carries
  // both 推广计划 and 关键词, and the keyword is the unit judged.
  let keys = headers.map(fn(h) { header_key(h) })
  for alias in column_aliases(field) {
    let key = header_key(alias)
    let mut i = 0
    while i < keys.length() {
      if keys[i] == key {
        return i
      }
      i += 1
    }
  }
  -1
}

///|
/// Which platform an export most likely came from, judged by its
/// distinctive headers. "" when nothing distinctive is present.
pub fn detect_platform(input : String) -> String {
  let rows = parse_csv(input)
  if rows.length() == 0 {
    return ""
  }
  let keys = rows[0].map(fn(h) { header_key(h) })
  let has = fn(name : String) { keys.contains(header_key(name)) }
  let has_any = fn(names : Array[String]) {
    names.any(fn(n) { keys.contains(header_key(n)) })
  }
  if has_any(["total sales", "online store sessions", "average order value"]) &&
    has_any(["sessions", "online store sessions", "orders", "total sales"]) {
    "Shopify"
  } else if has_any([
    "total advertising cost of sales", "acos", "7 day total sales",
    "7 day total orders",
  ]) {
    "Amazon Ads"
  } else if has("gmv") && has_any(["expense", "ad name", "product ads", "orders"]) {
    "Shopee Ads"
  } else if has_any(["lazada", "sponsored discovery", "sponsored campaign"]) {
    "Lazada Sponsored"
  } else if has_any(["amount spent", "link clicks", "ad set name", "reporting starts"]) {
    "Meta"
  } else if has_any(["支付roi", "成交roi", "直播间名称", "千川"]) ||
    (has("商品点击次数") && has_any(["成交订单数", "成交金额"])) {
    "巨量千川"
  } else if has_any(["封面点击量", "封面曝光量", "磁力", "快手"]) ||
    (has_any(["直播观看人数", "直播间观看人数"]) && has("曝光量")) {
    "磁力引擎"
  } else if has_any(["千次曝光价格", "腾讯广告", "朋友圈"]) {
    "腾讯广告"
  } else if has_any(["私信开口数", "笔记点击量", "聚光", "小红书"]) ||
    (has("互动量") && has("展现量")) {
    "小红书聚光"
  } else if has_any(["收藏宝贝数", "宝贝名称", "万相台"]) {
    "淘宝万相台"
  } else if has_any(["成交订单量", "投产比", "京准通"]) {
    "京东京准通"
  } else if has_any(["拼多多", "多多搜索"]) ||
    (has("平均点击花费") && has("交易额")) {
    "拼多多"
  } else if has_any(["百度", "推广单元"]) ||
    (has_any(["关键词", "搜索词"]) && has("展现量") && has("消费")) {
    "百度营销"
  } else if has_any(["展示数", "点击数", "巨量引擎"]) ||
    (has_any(["3秒播放量", "3s播放量"]) && has_any(["转化数", "消耗"])) {
    "巨量引擎"
  } else if has_any(["video views", "cost per result", "6-second video views"]) &&
    has_any(["cost", "campaign name"]) {
    "TikTok Ads"
  } else if has("广告计划名称") && has("消耗金额") &&
    has("展示次数") && has("点击次数") {
    "TikTok"
  } else if has("cost") &&
    has_any(["impr", "ad group", "conv value", "conversions value", "keyword", "search term"]) {
    "Google"
  } else if has("曝光量") && has("平均点击价格") && has("转化量") {
    "腾讯广告"
  } else {
    ""
  }
}

///|
/// Currency of an export: explicit header markers win (USD / $ /
/// 美元, CNY / RMB / ¥ / 元), otherwise the platform default.
/// "" when neither says (generic exports) — totals then stay in
/// their own unlabelled bucket instead of mixing with CNY/USD.
pub fn detect_currency(input : String, platform : String) -> String {
  let rows = parse_csv(input)
  if rows.length() > 0 {
    let joined = join_text(rows[0], " ")
    let key = header_key(joined)
    if key.contains("usd") || joined.contains("$") || joined.contains("美元") {
      return "USD"
    }
    if key.contains("cny") || key.contains("rmb") || joined.contains("¥") ||
      joined.contains("￥") || joined.contains("人民币") ||
      joined.contains("（元）") || joined.contains("(元)") {
      return "CNY"
    }
  }
  platform_profile(platform).currency
}

///|
/// Rewrite one export (any recognised platform / Chinese headers)
/// into the canonical shape. Dates are normalised to YYYY-MM-DD
/// (YYYY/MM/DD and "Dec 1, 2026" are understood). Reported
/// ctr/cpc/cpm/roas columns, when present under those exact names,
/// are carried over so the validator can still compare them.
/// Unrecognised input is returned unchanged.
pub fn normalize_csv(input : String) -> String {
  normalize_csv_as(input, detect_platform(input), false)
}

///|
/// Merge several exports (e.g. Meta + TikTok + Google) into one
/// canonical CSV. Campaign names are prefixed with their platform
/// when the platform is recognised, so the merged table can be
/// summarised, ranked and alerted on as a whole.
pub fn merge_csvs(inputs : Array[String]) -> String {
  let out = StringBuilder()
  out.write_string(canonical_header())
  // Exact-duplicate removal happens in analyze.mbt, which counts
  // and reports removed rows instead of dropping them silently.
  for input in inputs {
    let normalized = normalize_csv_as(input, detect_platform(input), true)
    let rows = parse_csv(normalized)
    let mut r = 1
    while r < rows.length() {
      out.write_char('\n')
      out.write_string(join_csv_row(rows[r]))
      r += 1
    }
  }
  out.to_string()
}

///|
fn canonical_header() -> String {
  "date,campaign,impressions,clicks,spend,revenue,conversions,platform,currency,category,orders,add_to_cart,favorites,interactions,video_views,video_3s,video_complete,checkouts,video_2s,video_6s"
}

///|
fn normalize_csv_as(
  input : String,
  platform : String,
  prefix_platform : Bool,
) -> String {
  let rows = parse_csv(input)
  if rows.length() == 0 {
    return input
  }
  let headers = rows[0]
  let date_col = field_column(headers, "date")
  let campaign_col = field_column(headers, "campaign")
  let impressions_col = field_column(headers, "impressions")
  let clicks_col = field_column(headers, "clicks")
  let spend_col = field_column(headers, "spend")
  if date_col < 0 || impressions_col < 0 {
    return input
  }
  // Shopify-style store reports have sessions/orders/sales but no
  // ad clicks or spend; orders stand in for clicks and spend is 0
  // so the order-conversion analysis can run on the same shape.
  let orders_col = field_column(headers, "orders")
  let revenue_col = field_column(headers, "revenue")
  let conversions_col = field_column(headers, "conversions")
  let extra_fields = [
    "add_to_cart", "favorites", "interactions", "video_views", "video_3s",
    "video_complete", "checkouts", "video_2s", "video_6s",
  ]
  let extra_cols = extra_fields.map(fn(f) { field_column(headers, f) })
  let profile = platform_profile(platform)
  let currency = detect_currency(input, platform)
  // Already-canonical input (a merged table) carries its own
  // platform/currency/category per row; keep them instead of
  // re-detecting from the generic canonical headers.
  let platform_col = column_index(
    headers.map(fn(h) { lower(trim_field(h)) }),
    ["platform"],
  )
  let currency_col = column_index(
    headers.map(fn(h) { lower(trim_field(h)) }),
    ["currency"],
  )
  let category_col = column_index(
    headers.map(fn(h) { lower(trim_field(h)) }),
    ["category"],
  )
  // Reported metric columns only under their exact short names:
  // platform CTR/CPC definitions differ (all clicks vs link clicks),
  // so comparing those would produce false mismatches.
  let metric_cols = ["ctr", "cpc", "cpm", "roas"].map(fn(name) {
    column_index(headers.map(fn(h) { lower(trim_field(h)) }), [name])
  })
  let has_metrics = metric_cols.any(fn(c) { c >= 0 })
  let out = StringBuilder()
  out.write_string(canonical_header())
  if has_metrics {
    out.write_string(",ctr,cpc,cpm,roas")
  }
  let mut r = 1
  while r < rows.length() {
    let row = rows[r]
    let mut campaign = cell(row, campaign_col)
    if campaign == "" {
      campaign = "全部广告"
    }
    if prefix_platform && platform != "" {
      campaign = platform + " · " + campaign
    }
    let clicks_text = if clicks_col >= 0 {
      cell(row, clicks_col)
    } else if orders_col >= 0 {
      cell(row, orders_col)
    } else {
      ""
    }
    let spend_text = if spend_col >= 0 {
      cell(row, spend_col)
    } else {
      "0"
    }
    let fields = [
      normalize_date(cell(row, date_col)),
      campaign,
      cell(row, impressions_col),
      clicks_text,
      spend_text,
      if revenue_col >= 0 { cell(row, revenue_col) } else { "" },
      if conversions_col >= 0 { cell(row, conversions_col) } else { "" },
      if platform_col >= 0 && cell(row, platform_col) != "" {
        cell(row, platform_col)
      } else {
        platform
      },
      if currency_col >= 0 && cell(row, currency_col) != "" {
        cell(row, currency_col)
      } else {
        currency
      },
      if category_col >= 0 && cell(row, category_col) != "" {
        cell(row, category_col)
      } else {
        profile.category
      },
      if orders_col >= 0 { cell(row, orders_col) } else { "" },
    ]
    out.write_char('\n')
    out.write_string(join_csv_row(fields))
    for col in extra_cols {
      out.write_char(',')
      out.write_string(csv_escape(if col >= 0 { cell(row, col) } else { "" }))
    }
    if has_metrics {
      for col in metric_cols {
        out.write_char(',')
        out.write_string(csv_escape(cell(row, col)))
      }
    }
    r += 1
  }
  out.to_string()
}

///|
/// Normalise a date cell to YYYY-MM-DD. Understands YYYY-MM-DD,
/// YYYY/MM/DD and English "Dec 1, 2026" / "1 Dec 2026" (Google).
/// Anything else is returned as-is for the validator to flag.
fn normalize_date(text : String) -> String {
  let raw = trim_field(text)
  // "2026-12-01 00:00:00" and "2026年12月1日" both occur in
  // domestic exports.
  let first_token = split_char(raw, ' ')[0]
  let no_time = if first_token.contains("-") || first_token.contains("/") {
    first_token
  } else {
    raw
  }
  let t = no_time
    .replace(old="年", new="-")
    .replace(old="月", new="-")
    .replace(old="日", new="")
  let dash = split_char(t, '-')
  if dash.length() == 3 {
    match (parse_uint(dash[0]), parse_uint(dash[1]), parse_uint(dash[2])) {
      (Some(y), Some(m), Some(d)) =>
        if y > 31 {
          return y.to_string() + "-" + pad2(m) + "-" + pad2(d)
        }
      _ => ()
    }
  }
  let slash = split_char(t, '/')
  if slash.length() == 3 {
    match (parse_uint(slash[0]), parse_uint(slash[1]), parse_uint(slash[2])) {
      (Some(y), Some(m), Some(d)) =>
        if y > 31 {
          return y.to_string() + "-" + pad2(m) + "-" + pad2(d)
        }
      _ => ()
    }
  }
  // English month names, either order.
  let cleaned = t.replace(old=",", new=" ")
  let parts = split_char(cleaned, ' ').filter(fn(p) { p != "" })
  if parts.length() == 3 {
    let months = [
      "jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov",
      "dec",
    ]
    let month_of = fn(s : String) -> Int32 {
      let key = header_key(s)
      let mut i = 0
      while i < months.length() {
        if key.length() >= 3 && key.substring(start=0, end=3) == months[i] {
          return i + 1
        }
        i += 1
      }
      0
    }
    let m0 = month_of(parts[0])
    let m1 = month_of(parts[1])
    if m0 > 0 {
      match (parse_uint(parts[1]), parse_uint(parts[2])) {
        (Some(d), Some(y)) =>
          return y.to_string() + "-" + pad2(m0) + "-" + pad2(d)
        _ => ()
      }
    }
    if m1 > 0 {
      match (parse_uint(parts[0]), parse_uint(parts[2])) {
        (Some(d), Some(y)) =>
          return y.to_string() + "-" + pad2(m1) + "-" + pad2(d)
        _ => ()
      }
    }
  }
  t
}

///|
fn join_csv_row(fields : Array[String]) -> String {
  let out = StringBuilder()
  let mut first = true
  for field in fields {
    if !first {
      out.write_char(',')
    }
    first = false
    out.write_string(csv_escape(field))
  }
  out.to_string()
}

///|
fn csv_escape(s : String) -> String {
  let needs_quotes = s
    .to_array()
    .any(fn(c) { c == ',' || c == '"' || c == '\n' || c == '\r' })
  if !needs_quotes {
    return s
  }
  let out = StringBuilder()
  out.write_char('"')
  for c in s.to_array() {
    if c == '"' {
      out.write_string("\"\"")
    } else {
      out.write_char(c)
    }
  }
  out.write_char('"')
  out.to_string()
}
