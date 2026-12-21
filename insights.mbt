///|
/// Decision insights, judged per platform.
///
/// There is no single template: 千川 is ranked by deal cost and
/// flagged for live/short-video deals that never came, 巨量引擎 by
/// conversion cost with creative-fatigue warnings, 磁力引擎 by
/// live-view conversion, 小红书聚光 by interactions/favourites and
/// seeding conversion, 百度/Google by keyword click cost and
/// conversion rate, 万相台/京准通/拼多多 by 投入产出比 with
/// add-to-cart/favourite follow-through, Meta by its
/// click→cart→checkout→purchase funnel, TikTok Ads by video
/// viewing to conversion, Amazon Ads by advertising cost of sales,
/// Shopee/Lazada by orders and return on spend, Shopify by order
/// conversion. Ranking, alert baselines and totals are always
/// computed inside one platform + one currency, so CNY and USD
/// never mix and a 千川 group never competes with an Amazon group.

///|
pub(all) struct RankEntry {
  group : String
  platform : String
  currency : String
  category : String
  impressions : Double
  clicks : Double
  spend : Double
  revenue : Double
  conversions : Double
  orders : Double
  add_to_cart : Double
  favorites : Double
  interactions : Double
  video_views : Double
  video_3s : Double
  video_complete : Double
  checkouts : Double
  video_2s : Double
  video_6s : Double
  has_revenue : Bool
  has_conversions : Bool
  has_orders : Bool
  rank_ctr : Int
  rank_cpc : Int
  rank_roas : Int
  ctr_early : Double?
  ctr_late : Double?
  flags : Array[String]
} derive(Debug)

///|
pub(all) struct Alert {
  kind : String
  group : String
  platform : String
  currency : String
  date : String
  message : String
} derive(Debug)

///|
/// One platform's own block: its focus, its ranking, its alerts.
pub(all) struct PlatformInsights {
  platform : String
  currency : String
  category : String
  focus : String
  primary_metric : String
  ranking : Array[RankEntry]
  alerts : Array[Alert]
} derive(Debug)

///|
pub(all) struct Insights {
  ranking : Array[RankEntry]
  alerts : Array[Alert]
  platforms : Array[PlatformInsights]
} derive(Debug)

///|
struct DayRow {
  date : String
  ordinal : Int
  group : String
  platform : String
  currency : String
  category : String
  impressions : Double
  clicks : Double
  spend : Double
  revenue : Double
  has_revenue : Bool
  conversions : Double
  has_conversions : Bool
  orders : Double
  has_orders : Bool
  add_to_cart : Double
  favorites : Double
  interactions : Double
  video_views : Double
  video_3s : Double
  video_complete : Double
  checkouts : Double
  video_2s : Double
  video_6s : Double
}

///|
/// Ranking + alerts for one export, or a merged multi-platform
/// table. Each platform + currency is analysed on its own terms;
/// `platforms` carries the per-platform blocks, `ranking`/`alerts`
/// are the same entries concatenated platform by platform.
pub fn insights_csv(input : String) -> Insights {
  insights_csv_with_targets(input, 0.0, 0.0)
}

///|
/// Same as insights_csv, with user-set target CPA / target ROAS
/// (0 = unset). Burn alerts then grade zero-return spend by how
/// many target CPAs it has consumed; without a target they fall
/// back to the platform's own historical baseline and say so.
pub fn insights_csv_with_targets(
  input : String,
  target_cpa : Double,
  target_roas : Double,
) -> Insights {
  let rows = usable_rows(normalize_csv(input))
  let platforms : Array[PlatformInsights] = []
  let ranking : Array[RankEntry] = []
  let alerts : Array[Alert] = []
  for key in platform_keys(rows) {
    let mine = rows.filter(fn(r) { platform_key_of(r) == key })
    let first = mine[0]
    let profile = platform_profile(first.platform)
    let block_ranking = build_ranking(mine, target_cpa, target_roas)
    let block_alerts = build_alerts(mine, target_cpa, target_roas)
    platforms.push({
      platform: first.platform,
      currency: first.currency,
      category: profile.category,
      focus: profile.focus,
      primary_metric: profile.primary_metric,
      ranking: block_ranking,
      alerts: block_alerts,
    })
    for entry in block_ranking {
      ranking.push(entry)
    }
    for alert in block_alerts {
      alerts.push(alert)
    }
  }
  { ranking, alerts, platforms }
}

///|
fn platform_key_of(row : DayRow) -> String {
  row.platform + "|" + row.currency
}

///|
fn platform_keys(rows : Array[DayRow]) -> Array[String] {
  let keys : Array[String] = []
  for row in rows {
    let key = platform_key_of(row)
    if !keys.contains(key) {
      keys.push(key)
    }
  }
  keys
}

///|
fn exact_col(headers : Array[String], name : String) -> Int {
  column_index(headers.map(fn(h) { lower(trim_field(h)) }), [name])
}

///|
fn usable_rows(canonical : String) -> Array[DayRow] {
  let parsed = parse_csv(canonical)
  let out : Array[DayRow] = []
  if parsed.length() == 0 {
    return out
  }
  let headers = parsed[0]
  let date_col = field_column(headers, "date")
  let group_col = field_column(headers, "campaign")
  let impressions_col = field_column(headers, "impressions")
  let clicks_col = field_column(headers, "clicks")
  let spend_col = field_column(headers, "spend")
  let revenue_col = field_column(headers, "revenue")
  let conversions_col = field_column(headers, "conversions")
  let orders_col = field_column(headers, "orders")
  let cart_col = field_column(headers, "add_to_cart")
  let favorites_col = field_column(headers, "favorites")
  let interactions_col = field_column(headers, "interactions")
  let views_col = field_column(headers, "video_views")
  let video_3s_col = field_column(headers, "video_3s")
  let complete_col = field_column(headers, "video_complete")
  let checkouts_col = field_column(headers, "checkouts")
  let video_2s_col = field_column(headers, "video_2s")
  let video_6s_col = field_column(headers, "video_6s")
  let platform_col = exact_col(headers, "platform")
  let currency_col = exact_col(headers, "currency")
  let category_col = exact_col(headers, "category")
  let optional = fn(row : Array[String], col : Int) -> Double {
    if col < 0 || cell(row, col) == "" {
      0.0
    } else {
      match usable_number(row, col) {
        Some(v) => v
        None => 0.0
      }
    }
  }
  let mut r = 1
  while r < parsed.length() {
    let row = parsed[r]
    let date_text = cell(row, date_col)
    let group = cell(row, group_col)
    let impressions = usable_number(row, impressions_col)
    let clicks = usable_number(row, clicks_col)
    let spend = usable_number(row, spend_col)
    let revenue_text = cell(row, revenue_col)
    let conversions_text = cell(row, conversions_col)
    let orders_text = cell(row, orders_col)
    let revenue = if revenue_text == "" {
      Some(0.0)
    } else {
      usable_number(row, revenue_col)
    }
    let conversions = if conversions_text == "" {
      Some(0.0)
    } else {
      usable_number(row, conversions_col)
    }
    match (
      parse_date(date_text),
      impressions,
      clicks,
      spend,
      revenue,
      conversions,
    ) {
      (
        Some(ordinal),
        Some(imp),
        Some(clk),
        Some(sp),
        Some(rev),
        Some(conv),
      ) =>
        if group != "" && !(imp == 0.0 && clk > 0.0) {
          let platform = cell(row, platform_col)
          out.push({
            date: date_text,
            ordinal,
            group,
            platform,
            currency: cell(row, currency_col),
            category: cell(row, category_col),
            impressions: imp,
            clicks: clk,
            spend: sp,
            revenue: rev,
            has_revenue: revenue_col >= 0 && revenue_text != "",
            conversions: conv,
            has_conversions: conversions_col >= 0 && conversions_text != "",
            orders: optional(row, orders_col),
            has_orders: orders_col >= 0 && orders_text != "",
            add_to_cart: optional(row, cart_col),
            favorites: optional(row, favorites_col),
            interactions: optional(row, interactions_col),
            video_views: optional(row, views_col),
            video_3s: optional(row, video_3s_col),
            video_complete: optional(row, complete_col),
            checkouts: optional(row, checkouts_col),
            video_2s: optional(row, video_2s_col),
            video_6s: optional(row, video_6s_col),
          })
        }
      _ => ()
    }
    r += 1
  }
  out
}

///|
fn group_names(rows : Array[DayRow]) -> Array[String] {
  let names : Array[String] = []
  for row in rows {
    if !names.contains(row.group) {
      names.push(row.group)
    }
  }
  names
}

///|
fn rows_of(rows : Array[DayRow], group : String) -> Array[DayRow] {
  let mine = rows.filter(fn(r) { r.group == group })
  let mut i = 1
  while i < mine.length() {
    let mut j = i
    while j > 0 && mine[j].ordinal < mine[j - 1].ordinal {
      let tmp = mine[j]
      mine[j] = mine[j - 1]
      mine[j - 1] = tmp
      j -= 1
    }
    i += 1
  }
  mine
}

///|
/// The one number this platform is ranked by, with its own label.
/// (label, value, higher_is_better, is_percent)
fn focus_metric(entry : RankEntry) -> (String, Double?, Bool, Bool) {
  let deals = if entry.orders > 0.0 { entry.orders } else { entry.conversions }
  let conv = if entry.conversions > 0.0 {
    entry.conversions
  } else {
    entry.orders
  }
  let ratio = fn(num : Double, den : Double) -> Double? {
    if den > 0.0 { Some(num / den) } else { None }
  }
  match platform_profile(entry.platform).primary_metric {
    "deal_cost" => ("成交成本", ratio(entry.spend, deals), false, false)
    "conversion_cost" => ("转化成本", ratio(entry.spend, conv), false, false)
    "live_conversion_rate" =>
      ("直播观看转化率", ratio(conv, entry.video_views), true, true)
    "interaction_rate" =>
      // 互动量通常已包含收藏：只用互动量算互动率，收藏单列，
      // 不相加，避免重复计算。无互动列时才用收藏近似。
      (
        "互动率（收藏单列）",
        ratio(
          if entry.interactions > 0.0 {
            entry.interactions
          } else {
            entry.favorites
          },
          entry.impressions,
        ),
        true,
        true,
      )
    "keyword_conversion_rate" =>
      ("关键词转化率", ratio(conv, entry.clicks), true, true)
    "purchase_roas" => ("Purchase ROAS", ratio(entry.revenue, entry.spend), true, false)
    "video_conversion_rate" =>
      ("播放转化率", ratio(conv, entry.video_views), true, true)
    "acos" => ("广告销售占比ACOS", ratio(entry.spend, entry.revenue), false, true)
    "orders_per_session" =>
      ("订单数/会话数", ratio(entry.orders, entry.impressions), true, true)
    _ =>
      (
        if entry.platform == "淘宝万相台" || entry.platform == "京东京准通" ||
          entry.platform == "拼多多" {
          "投入产出比"
        } else {
          "收入回报"
        },
        ratio(entry.revenue, entry.spend),
        true,
        false,
      )
  }
}

///|
fn focus_text(entry : RankEntry) -> String {
  let (label, value, _, is_percent) = focus_metric(entry)
  let main = label +
    " " +
    (if is_percent { percent_text(value) } else { fixed_text(value) })
  let conv = if entry.conversions > 0.0 {
    entry.conversions
  } else {
    entry.orders
  }
  match entry.platform {
    "Meta" => {
      // Cost per Purchase alongside ROAS; cart->purchase is an
      // auxiliary event-count diagnostic, never the ranking basis.
      let mut text = main
      if conv > 0.0 {
        text += " · Cost per Purchase " + format_fixed(entry.spend / conv, 2)
      }
      if entry.add_to_cart > 0.0 {
        text +=
          " · 加购到购买率(辅助,事件计数) " +
          percent_text(Some(conv / entry.add_to_cart))
      }
      text
    }
    "TikTok Ads" | "TikTok" => {
      let mut text = main
      if entry.video_views > 0.0 && entry.video_6s > 0.0 {
        text +=
          " · 6秒播放率 " + percent_text(Some(entry.video_6s / entry.video_views))
      }
      if entry.video_views > 0.0 && entry.video_2s > 0.0 {
        text +=
          " · 2秒播放率 " + percent_text(Some(entry.video_2s / entry.video_views))
      }
      if entry.video_views > 0.0 && entry.video_complete > 0.0 {
        text +=
          " · 完播率 " +
          percent_text(Some(entry.video_complete / entry.video_views))
      }
      text
    }
    "小红书聚光" =>
      main + " · 收藏 " + format_number(entry.favorites) + "（不与互动相加）"
    _ => main
  }
}

///|
fn build_ranking(
  rows : Array[DayRow],
  target_cpa : Double,
  target_roas : Double,
) -> Array[RankEntry] {
  let entries : Array[RankEntry] = []
  for name in group_names(rows) {
    let mine = rows_of(rows, name)
    let mut impressions = 0.0
    let mut clicks = 0.0
    let mut spend = 0.0
    let mut revenue = 0.0
    let mut conversions = 0.0
    let mut orders = 0.0
    let mut add_to_cart = 0.0
    let mut favorites = 0.0
    let mut interactions = 0.0
    let mut video_views = 0.0
    let mut video_3s = 0.0
    let mut video_complete = 0.0
    let mut checkouts = 0.0
    let mut video_2s = 0.0
    let mut video_6s = 0.0
    let mut has_revenue = false
    let mut has_conversions = false
    let mut has_orders = false
    for row in mine {
      impressions += row.impressions
      clicks += row.clicks
      spend += row.spend
      revenue += row.revenue
      conversions += row.conversions
      orders += row.orders
      add_to_cart += row.add_to_cart
      favorites += row.favorites
      interactions += row.interactions
      video_views += row.video_views
      video_3s += row.video_3s
      video_complete += row.video_complete
      checkouts += row.checkouts
      video_2s += row.video_2s
      video_6s += row.video_6s
      has_revenue = has_revenue || row.has_revenue
      has_conversions = has_conversions || row.has_conversions
      has_orders = has_orders || row.has_orders
    }
    let first = mine[0]
    let (ctr_early, ctr_late) = ctr_halves(mine)
    let entry : RankEntry = {
      group: name,
      platform: first.platform,
      currency: first.currency,
      category: first.category,
      impressions,
      clicks,
      spend,
      revenue,
      conversions,
      orders,
      add_to_cart,
      favorites,
      interactions,
      video_views,
      video_3s,
      video_complete,
      checkouts,
      video_2s,
      video_6s,
      has_revenue,
      has_conversions,
      has_orders,
      rank_ctr: 0,
      rank_cpc: 0,
      rank_roas: 0,
      ctr_early,
      ctr_late,
      flags: platform_flags(
        first.platform,
        mine,
        impressions,
        clicks,
        spend,
        revenue,
        conversions,
        orders,
        add_to_cart,
        favorites,
        interactions,
        video_views,
        checkouts,
        has_revenue,
        has_conversions,
        has_orders,
        ctr_early,
        ctr_late,
        target_cpa,
        target_roas,
      ),
    }
    entries.push(entry)
  }
  // Peer context inside this platform only: an entry whose focus
  // metric is under half the platform average gets called out in
  // that platform's own terms.
  // Median of sufficiently-sampled peers: an unweighted mean of
  // ratios is skewed by tiny groups; practitioners compare to the
  // typical peer, not the average of ratios.
  let peer_values : Array[Double] = []
  for other in entries {
    if other.impressions >= 1000.0 && other.clicks >= 20.0 {
      match focus_metric(other).1 {
        Some(v) => peer_values.push(v)
        None => ()
      }
    }
  }
  let mut pi = 1
  while pi < peer_values.length() {
    let mut pj = pi
    while pj > 0 && peer_values[pj] < peer_values[pj - 1] {
      let tmp = peer_values[pj]
      peer_values[pj] = peer_values[pj - 1]
      peer_values[pj - 1] = tmp
      pj -= 1
    }
    pi += 1
  }
  let peer_median = if peer_values.length() >= 3 {
    Some(peer_values[peer_values.length() / 2])
  } else {
    None
  }
  let with_peer = entries.map(fn(entry) {
    let (_, value, higher_better, _) = focus_metric(entry)
    let flags = entry.flags.copy()
    match (value, peer_median) {
      (Some(v), Some(median)) =>
        if higher_better && entry.impressions >= 1000.0 &&
          entry.clicks >= 20.0 && median > 0.0 && v < median * 0.5 {
          flags.push(
            "低于同平台典型水平：" +
            focus_text(entry) +
            "，不到同平台中位数的一半",
          )
        }
      _ => ()
    }
    { ..entry, flags }
  })
  let ranked = with_peer.map(fn(entry) {
    {
      ..entry,
      rank_ctr: rank_of(with_peer, entry, fn(m) { m.ctr }, true),
      rank_cpc: rank_of(with_peer, entry, fn(m) { m.cpc }, false),
      rank_roas: rank_of(with_peer, entry, fn(m) { m.roas }, true),
    }
  })
  let mut i = 1
  while i < ranked.length() {
    let mut j = i
    while j > 0 && entry_before(ranked[j], ranked[j - 1]) {
      let tmp = ranked[j]
      ranked[j] = ranked[j - 1]
      ranked[j - 1] = tmp
      j -= 1
    }
    i += 1
  }
  ranked
}

///|
/// Flags in each platform's own language. Fatigue only applies
/// where creatives tire; e-commerce platforms are flagged on
/// deals and cart/favourite follow-through instead, search on
/// expensive keywords without conversions, Meta on funnel breaks,
/// 小红书 on missing interactions, Amazon on sales-share, Shopify
/// on order conversion.
fn platform_flags(
  platform : String,
  mine : Array[DayRow],
  impressions : Double,
  clicks : Double,
  spend : Double,
  revenue : Double,
  conversions : Double,
  orders : Double,
  add_to_cart : Double,
  favorites : Double,
  interactions : Double,
  video_views : Double,
  checkouts : Double,
  has_revenue : Bool,
  has_conversions : Bool,
  has_orders : Bool,
  ctr_early : Double?,
  ctr_late : Double?,
  target_cpa : Double,
  target_roas : Double,
) -> Array[String] {
  let flags : Array[String] = []
  let data_insufficient = impressions < 1000.0 || clicks < 20.0
  if data_insufficient {
    flags.push(
      "数据不足：展示 " +
      format_number(impressions) +
      "、点击 " +
      format_number(clicks) +
      "，样本太小，暂不下结论",
    )
    return flags
  }
  let creative_platform = [
    "", "巨量千川", "巨量引擎", "磁力引擎", "腾讯广告", "小红书聚光", "Meta",
    "TikTok Ads", "TikTok",
  ].contains(platform)
  if creative_platform {
    match (ctr_early, ctr_late) {
      (Some(early), Some(late)) =>
        if early > 0.0 && late <= early * 0.7 {
          let subject = match platform {
            "巨量千川" => "短视频/直播素材衰退预警"
            "小红书聚光" => "笔记衰退预警"
            "磁力引擎" => "直播素材衰退预警"
            _ => "衰退预警"
          }
          flags.push(
            subject +
            "：点击率从 " +
            percent_text(Some(early)) +
            " 掉到 " +
            percent_text(Some(late)) +
            "，建议结合频次与受众重叠确认后，再考虑换新或降预算",
          )
        }
      _ => ()
    }
    // Hook decay by the platform's own viewing metric: TikTok
    // reports 2s/6s views (no 3s standard there), domestic video
    // reports 3s. No matching column -> no judgement at all.
    let is_tiktok = platform == "TikTok Ads" || platform == "TikTok"
    let has_6s = mine.any(fn(r) { r.video_6s > 0.0 })
    let has_2s = mine.any(fn(r) { r.video_2s > 0.0 })
    let (hook_label, hook_num) : (String, (DayRow) -> Double) = if is_tiktok {
      if has_6s {
        ("6秒播放率", fn(r : DayRow) { r.video_6s })
      } else if has_2s {
        ("2秒播放率", fn(r : DayRow) { r.video_2s })
      } else {
        ("", fn(r : DayRow) { 0.0 })
      }
    } else {
      ("3秒播放率", fn(r : DayRow) { r.video_3s })
    }
    if hook_label != "" {
      let (hook_early, hook_late) = ratio_halves(
        mine,
        hook_num,
        fn(r) { r.video_views },
        1000.0,
        50.0,
      )
      match (hook_early, hook_late) {
        (Some(early), Some(late)) =>
          if early > 0.0 && late <= early * 0.7 {
            flags.push(
              "开头衰退：" +
              hook_label +
              "从 " +
              percent_text(Some(early)) +
              " 掉到 " +
              percent_text(Some(late)) +
              "，建议先换素材开头再观察",
            )
          }
        _ => ()
      }
    }
  }
  let deals = if orders > 0.0 { orders } else { conversions }
  match platform {
    "巨量千川" =>
      if spend > 0.0 && deals == 0.0 && (has_orders || has_conversions) {
        flags.push(
          "花钱无成交：已花费 " +
          format_fixed(spend, 2) +
          "，成交订单为 0，先查直播间/商品承接",
        )
      }
    "磁力引擎" =>
      if video_views >= 1000.0 && deals == 0.0 {
        flags.push(
          "有人看没转化：直播观看 " +
          format_number(video_views) +
          "，转化/成交为 0，先查直播间承接",
        )
      }
    "小红书聚光" => {
      if spend > 0.0 && interactions + favorites == 0.0 {
        flags.push(
          "花钱无互动收藏：已花费 " +
          format_fixed(spend, 2) +
          "，互动和收藏都是 0，笔记种草没起来",
        )
      }
      if interactions > 0.0 && conversions == 0.0 && has_conversions {
        flags.push(
          "有互动无种草转化：互动 " +
          format_number(interactions) +
          "、收藏 " +
          format_number(favorites) +
          "，转化仍为 0",
        )
      }
    }
    "百度营销" | "Google Ads" | "Google" =>
      if spend > 0.0 && conversions == 0.0 && has_conversions {
        flags.push(
          "贵词无转化（观察期累计）：已花费 " +
          format_fixed(spend, 2) +
          "，转化仍为 0；考虑转化延迟后，再结合搜索词相关性降价或收紧匹配",
        )
      }
    "淘宝万相台" | "京东京准通" | "拼多多" | "Shopee Ads" | "Lazada Sponsored" => {
      if spend > 0.0 && deals == 0.0 && (has_orders || has_conversions) {
        flags.push(
          "花钱无成交：已花费 " +
          format_fixed(spend, 2) +
          "，成交/订单为 0",
        )
      }
      if add_to_cart + favorites > 0.0 && deals == 0.0 {
        flags.push(
          "加购收藏没转成交：加购 " +
          format_number(add_to_cart) +
          "、收藏 " +
          format_number(favorites) +
          "，成交仍为 0，先查价格与详情页",
        )
      }
    }
    "Meta" => {
      if add_to_cart > 0.0 && checkouts == 0.0 {
        flags.push(
          "事件漏斗提示（事件计数，未必同一批用户）：加购事件 " +
          format_number(add_to_cart) +
          "，发起结账事件为 0，先核对结账事件回传与承接",
        )
      }
      if checkouts > 0.0 && deals == 0.0 {
        flags.push(
          "事件漏斗提示（事件计数，未必同一批用户）：发起结账事件 " +
          format_number(checkouts) +
          "，购买事件为 0，先查支付、运费与购买事件回传",
        )
      }
      if spend > 0.0 && has_revenue && revenue == 0.0 {
        flags.push("花钱无收入：已花费 " + format_fixed(spend, 2) + "，购买收入为 0")
      }
    }
    "Amazon Ads" => {
      if spend > 0.0 && revenue == 0.0 && has_revenue {
        flags.push(
          "花钱无广告销售：已花费 " +
          format_fixed(spend, 2) +
          "，广告销售额为 0",
        )
      }
      if revenue > 0.0 && spend / revenue > 0.5 {
        flags.push(
          "ACOS 高于 50% 参考线： " +
          percent_text(Some(spend / revenue)) +
          "，订单 " +
          format_number(orders) +
          "；是否偏高需结合类目毛利判断，再考虑降竞价或优化关键词",
        )
      }
    }
    "Shopify" =>
      if impressions >= 1000.0 && orders == 0.0 {
        flags.push(
          "有访问无订单：访问 " +
          format_number(impressions) +
          "，订单为 0，先查结账环节",
        )
      }
    _ => {
      if spend > 0.0 && has_revenue && revenue == 0.0 {
        flags.push("花钱无收入：已花费 " + format_fixed(spend, 2) + "，收入为 0")
      }
      if spend > 0.0 && has_conversions && conversions == 0.0 {
        flags.push(
          "花钱无加购/转化：已花费 " + format_fixed(spend, 2) + "，加购/转化 为 0",
        )
      }
    }
  }
  let target_conv = if conversions > 0.0 { conversions } else { orders }
  if target_cpa > 0.0 && target_conv >= 10.0 && spend > 0.0 {
    let cpa = spend / target_conv
    if cpa > target_cpa * 1.5 {
      flags.push(
        "高于目标CPA：实际 " + format_fixed(cpa, 2) + "，是目标 " +
        format_fixed(target_cpa, 2) + " 的 " +
        format_fixed(cpa / target_cpa, 1) + " 倍",
      )
    }
  }
  if target_roas > 0.0 && spend > 0.0 && has_revenue {
    let roas = revenue / spend
    if roas < target_roas {
      flags.push(
        "低于目标ROAS：实际 " + format_fixed(roas, 2) +
        "，目标 " + format_fixed(target_roas, 2),
      )
    }
  }
  flags
}

///|
fn entry_metrics(entry : RankEntry) -> Metrics {
  compute_metrics(entry.impressions, entry.clicks, entry.spend, entry.revenue)
}

///|
fn rank_of(
  entries : Array[RankEntry],
  entry : RankEntry,
  pick : (Metrics) -> Double?,
  higher_better : Bool,
) -> Int {
  let mine = pick(entry_metrics(entry))
  let mut rank = 1
  for other in entries {
    if other.group != entry.group {
      match (mine, pick(entry_metrics(other))) {
        (Some(a), Some(b)) =>
          if (higher_better && b > a) || (!higher_better && b < a) {
            rank += 1
          }
        (None, Some(_)) => rank += 1
        _ => ()
      }
    }
  }
  rank
}

///|
/// Within one platform: its own focus metric first, then CTR,
/// then spend. Entries without the focus metric rank last.
fn entry_before(a : RankEntry, b : RankEntry) -> Bool {
  // Insufficient samples never outrank proven groups, however
  // flattering their ratio looks on a handful of clicks.
  let a_small = a.impressions < 1000.0 || a.clicks < 20.0
  let b_small = b.impressions < 1000.0 || b.clicks < 20.0
  if a_small != b_small {
    return b_small
  }
  let (_, va, higher_better, _) = focus_metric(a)
  let (_, vb, _, _) = focus_metric(b)
  match (va, vb) {
    (Some(x), Some(y)) =>
      if x != y {
        return if higher_better { x > y } else { x < y }
      }
    (Some(_), None) => return true
    (None, Some(_)) => return false
    _ => ()
  }
  let ma = entry_metrics(a)
  let mb = entry_metrics(b)
  match (ma.ctr, mb.ctr) {
    (Some(x), Some(y)) => if x != y { return x > y }
    (Some(_), None) => return true
    (None, Some(_)) => return false
    _ => ()
  }
  a.spend > b.spend
}

///|
fn ctr_halves(mine : Array[DayRow]) -> (Double?, Double?) {
  // 1000+ impressions and 30+ early clicks per side: below that a
  // 30% CTR swing is inside normal noise.
  ratio_halves(mine, fn(r) { r.clicks }, fn(r) { r.impressions }, 1000.0, 30.0)
}

///|
/// Numerator/denominator rate of the first vs second half of a
/// group's date range. Fatigue needs at least 4 calendar days,
/// enough denominator on both sides and enough early numerator
/// events; with a week or more of data the first day (learning /
/// cold start) is excluded from the early baseline.
fn ratio_halves(
  mine : Array[DayRow],
  num : (DayRow) -> Double,
  den : (DayRow) -> Double,
  min_den : Double,
  min_early_num : Double,
) -> (Double?, Double?) {
  if mine.length() < 2 {
    return (None, None)
  }
  let first_day = mine[0].ordinal
  let last_day = mine[mine.length() - 1].ordinal
  if last_day - first_day < 3 {
    return (None, None)
  }
  let start_day = if last_day - first_day >= 6 {
    first_day + 1
  } else {
    first_day
  }
  let midpoint = (start_day + last_day) / 2
  let mut early_num = 0.0
  let mut early_den = 0.0
  let mut late_num = 0.0
  let mut late_den = 0.0
  for row in mine {
    if row.ordinal < start_day {
      ()
    } else if row.ordinal <= midpoint {
      early_num += num(row)
      early_den += den(row)
    } else {
      late_num += num(row)
      late_den += den(row)
    }
  }
  if early_den < min_den || late_den < min_den ||
    early_num < min_early_num {
    return (None, None)
  }
  (Some(early_num / early_den), Some(late_num / late_den))
}

///|
/// Daily cost denominator + label in the platform's own terms:
/// 千川成交成本, 电商单均花费, 搜索关键词点击成本, 小红书互动成本,
/// Meta购买成本, Amazon单均广告花费, and so on.
fn daily_cost(row : DayRow) -> (String, Double) {
  let deals = if row.orders > 0.0 { row.orders } else { row.conversions }
  let conv = if row.conversions > 0.0 { row.conversions } else { row.orders }
  match row.platform {
    "巨量千川" => ("成交成本", deals)
    "淘宝万相台" | "京东京准通" | "拼多多" | "Shopee Ads" | "Lazada Sponsored" =>
      ("单均花费", deals)
    "Amazon Ads" => ("单均广告花费", row.orders)
    "百度营销" | "Google Ads" | "Google" => ("关键词点击成本", row.clicks)
    "小红书聚光" =>
      (
        "互动成本",
        if row.interactions > 0.0 { row.interactions } else { row.favorites },
      )
    "Meta" => ("购买成本", conv)
    "巨量引擎" | "磁力引擎" | "腾讯广告" | "TikTok Ads" | "TikTok" =>
      ("转化成本", conv)
    _ => ("每次点击成本", row.clicks)
  }
}

///|
fn spend_check_hint(platform : String) -> String {
  match platform {
    "巨量千川" => "确认是不是直播间预算或出价被改动"
    "磁力引擎" => "确认是不是直播投放预算被改动"
    "百度营销" | "Google Ads" | "Google" => "确认是不是关键词出价被改动"
    "淘宝万相台" | "京东京准通" | "拼多多" => "确认是不是活动预算被改动"
    "Amazon Ads" => "确认是不是竞价或预算被改动"
    "小红书聚光" => "确认是不是笔记投放预算被改动"
    "Meta" => "确认是不是预算或受众被改动"
    _ => "确认是不是预算或出价被改动"
  }
}

///|
fn no_return_phrase(platform : String) -> String {
  match platform {
    "巨量千川" => "只花钱无成交"
    "淘宝万相台" | "京东京准通" | "拼多多" | "Shopee Ads" | "Lazada Sponsored" =>
      "只花钱无成交"
    "Amazon Ads" => "只花钱无广告销售"
    "百度营销" | "Google Ads" | "Google" => "只花钱无转化"
    "小红书聚光" => "只花钱无互动转化"
    "Meta" => "只花钱无购买"
    "磁力引擎" => "只花钱无直播转化"
    _ => "只花钱不出单"
  }
}

///|
/// Burn alerts inside one platform + currency. Thresholds stay
/// relative to the group's own previous day and this platform's
/// own average day; the cost being watched is the platform's own
/// (成交成本/单均花费/关键词点击成本/...). Shopify has no ad
/// spend, so it watches order drops instead.
fn build_alerts(
  rows : Array[DayRow],
  target_cpa : Double,
  target_roas : Double,
) -> Array[Alert] {
  let alerts : Array[Alert] = []
  if rows.length() == 0 {
    return alerts
  }
  let platform = rows[0].platform
  let currency = rows[0].currency
  let mut account_spend = 0.0
  let mut account_cost_den = 0.0
  let mut group_days = 0
  for name in group_names(rows) {
    for day in daily_totals(rows_of(rows, name)) {
      account_spend += day.spend
      account_cost_den += daily_cost(day).1
      group_days += 1
    }
  }
  let avg_daily_spend = if group_days > 0 {
    account_spend / group_days.to_double()
  } else {
    0.0
  }
  let avg_cost = if account_cost_den > 0.0 {
    account_spend / account_cost_den
  } else {
    0.0
  }
  for name in group_names(rows) {
    let mine = daily_totals(rows_of(rows, name))
    let no_return_days : Array[DayRow] = []
    let mut i = 0
    while i < mine.length() {
      let today = mine[i]
      if platform == "Shopify" {
        if i > 0 && today.ordinal == mine[i - 1].ordinal + 1 {
          let prev = mine[i - 1]
          if prev.orders >= 10.0 && today.orders <= prev.orders * 0.5 &&
            today.impressions >= prev.impressions * 0.7 {
            alerts.push({
              kind: "orders_drop",
              group: name,
              platform,
              currency,
              date: today.date,
              message: "订单腰斩：" +
              name +
              " " +
              today.date +
              " 订单 " +
              format_number(today.orders) +
              "，比前一天 " +
              format_number(prev.orders) +
              " 少了一半以上，访问量没怎么掉，先查结账与支付环节",
            })
          }
        }
      } else {
        // No return means every reported return signal is zero;
        // revenue still in attribution while conversions exist is
        // not burning money.
        let any_signal = today.has_revenue || today.has_conversions ||
          today.has_orders
        let all_zero = (!today.has_revenue || today.revenue == 0.0) &&
          (!today.has_conversions || today.conversions == 0.0) &&
          (!today.has_orders || today.orders == 0.0)
        if today.spend >= avg_daily_spend * 0.5 && today.spend > 0.0 &&
          any_signal && all_zero {
          no_return_days.push(today)
        }
        if i > 0 && today.ordinal == mine[i - 1].ordinal + 1 {
          let prev = mine[i - 1]
          // Small bases double trivially (50 -> 150 is not the same
          // event as 5000 -> 15000): require a meaningful base and
          // a meaningful absolute increase vs the platform average.
          if prev.spend >= avg_daily_spend * 0.3 &&
            today.spend >= prev.spend * 2.0 &&
            today.spend - prev.spend >= avg_daily_spend * 0.5 &&
            today.spend >= avg_daily_spend {
            alerts.push({
              kind: "spend_spike",
              group: name,
              platform,
              currency,
              date: today.date,
              message: "花费翻倍：" +
              name +
              " " +
              today.date +
              " 花费 " +
              format_fixed(today.spend, 2) +
              "，是前一天 " +
              format_fixed(prev.spend, 2) +
              " 的 " +
              format_fixed(today.spend / prev.spend, 1) +
              " 倍（本平台平均每天每组花费 " +
              format_fixed(avg_daily_spend, 2) +
              "），" +
              spend_check_hint(platform),
            })
          }
          let (cost_label, today_den) = daily_cost(today)
          let (_, prev_den) = daily_cost(prev)
          let min_den = if cost_label == "关键词点击成本" ||
            cost_label == "每次点击成本" {
            50.0
          } else {
            20.0
          }
          if prev_den >= min_den && today_den >= min_den &&
            today.spend >= avg_daily_spend * 0.5 {
            let prev_cost = prev.spend / prev_den
            let today_cost = today.spend / today_den
            if prev_cost > 0.0 && today_cost >= prev_cost * 1.5 &&
              today_cost > avg_cost {
              alerts.push({
                kind: "cpc_spike",
                group: name,
                platform,
                currency,
                date: today.date,
                message: cost_label +
                "暴涨：" +
                name +
                " " +
                today.date +
                " " +
                cost_label +
                " " +
                format_fixed(today_cost, 2) +
                "，比前一天 " +
                format_fixed(prev_cost, 2) +
                " 涨了 " +
                format_fixed((today_cost / prev_cost - 1.0) * 100.0, 0) +
                "%（本平台平均" +
                cost_label +
                " " +
                format_fixed(avg_cost, 2) +
                "）；单日成本波动大，结合转化量再判断",
              })
            }
          }
          if platform == "Amazon Ads" && today.revenue > 0.0 &&
            today.orders >= 3.0 &&
            today.spend / today.revenue > 0.5 &&
            today.spend >= avg_daily_spend {
            alerts.push({
              kind: "acos_high",
              group: name,
              platform,
              currency,
              date: today.date,
              message: "广告销售占比偏高：" +
              name +
              " " +
              today.date +
              " ACOS " +
              percent_text(Some(today.spend / today.revenue)) +
              "，订单 " +
              format_number(today.orders) +
              "；是否偏高需结合类目毛利判断，再考虑降竞价或优化关键词",
            })
          }
        }
      }
      i += 1
    }
    let mut run_start = 0
    while run_start < no_return_days.length() {
      let mut run_end = run_start
      let mut run_spend = no_return_days[run_start].spend
      while run_end + 1 < no_return_days.length() &&
        no_return_days[run_end + 1].ordinal ==
        no_return_days[run_end].ordinal + 1 {
        run_end += 1
        run_spend += no_return_days[run_end].spend
      }
      let first = no_return_days[run_start]
      let last = no_return_days[run_end]
      let span = if run_end == run_start {
        first.date
      } else {
        first.date +
        " 至 " +
        last.date +
        " 连续 " +
        (run_end - run_start + 1).to_string() +
        " 天"
      }
      // With a target CPA, grade by target multiples consumed
      // (1x observe / 2x warn / 3x urgent). Without one, fall back
      // to the historical baseline and say so in the message.
      // One zero day is usually attribution delay; alert only on
      // 2+ consecutive days or a cumulatively large spend.
      let target_hit = target_cpa > 0.0 && run_spend >= target_cpa
      if target_hit ||
        (target_cpa <= 0.0 &&
          (run_end - run_start + 1 >= 2 ||
            run_spend >= avg_daily_spend * 2.0)) {
        alerts.push({
        kind: "spend_no_return",
        group: name,
        platform,
        currency,
        date: first.date,
        message: no_return_phrase(platform) +
        "：" +
        name +
        " " +
        span +
        " 共花费 " +
        format_fixed(run_spend, 2) +
        (if target_cpa > 0.0 {
          let multiple = run_spend / target_cpa
          let level = if multiple >= 3.0 {
            "🔴 紧急"
          } else if multiple >= 2.0 {
            "🟠 警告"
          } else {
            "🟡 观察"
          }
          "，已消耗目标CPA（" +
          format_fixed(target_cpa, 2) +
          "）的 " +
          format_fixed(multiple, 1) +
          " 倍 " +
          level
        } else {
          "（未设置目标CPA，按历史基线判断：本平台平均每天每组花费 " +
          format_fixed(avg_daily_spend, 2) +
          "）"
        }) +
        (if target_roas > 0.0 {
          "；目标ROAS " + format_fixed(target_roas, 2) + "，当前无回报"
        } else {
          ""
        }) +
        "；近期转化可能尚未完整回传，建议核对承接页与归因窗口后再决定观察、降预算或暂停",
        })
      }
      run_start = run_end + 1
    }
  }
  alerts
}

///|
fn daily_totals(mine : Array[DayRow]) -> Array[DayRow] {
  let out : Array[DayRow] = []
  for row in mine {
    let mut merged = false
    let mut i = 0
    while i < out.length() && !merged {
      if out[i].ordinal == row.ordinal {
        let d = out[i]
        out[i] = {
          ..d,
          impressions: d.impressions + row.impressions,
          clicks: d.clicks + row.clicks,
          spend: d.spend + row.spend,
          revenue: d.revenue + row.revenue,
          has_revenue: d.has_revenue || row.has_revenue,
          conversions: d.conversions + row.conversions,
          has_conversions: d.has_conversions || row.has_conversions,
          orders: d.orders + row.orders,
          has_orders: d.has_orders || row.has_orders,
          add_to_cart: d.add_to_cart + row.add_to_cart,
          favorites: d.favorites + row.favorites,
          interactions: d.interactions + row.interactions,
          video_views: d.video_views + row.video_views,
          video_3s: d.video_3s + row.video_3s,
          video_complete: d.video_complete + row.video_complete,
          checkouts: d.checkouts + row.checkouts,
          video_2s: d.video_2s + row.video_2s,
          video_6s: d.video_6s + row.video_6s,
        }
        merged = true
      }
      i += 1
    }
    if !merged {
      out.push(row)
    }
  }
  out
}

///|
fn alerts_list_markdown(alerts : Array[Alert]) -> String {
  if alerts.length() == 0 {
    return "烧钱报警：暂无报警，花费和成本都在正常范围。"
  }
  let out = StringBuilder()
  out.write_string("烧钱报警 " + alerts.length().to_string() + " 条：")
  for alert in alerts {
    out.write_string("\n- ⚠️ " + alert.message)
  }
  out.to_string()
}

///|
pub fn alerts_to_markdown(insights : Insights) -> String {
  if insights.platforms.length() <= 1 {
    return alerts_list_markdown(insights.alerts)
  }
  let out = StringBuilder()
  let mut first = true
  for block in insights.platforms {
    if !first {
      out.write_string("\n\n")
    }
    first = false
    out.write_string(
      "### " +
      platform_display_name(block.platform) +
      currency_suffix(block.currency) +
      "（" +
      block.focus +
      "）\n",
    )
    out.write_string(alerts_list_markdown(block.alerts))
  }
  out.to_string()
}

///|
fn currency_suffix(currency : String) -> String {
  if currency == "" { "" } else { " · " + currency }
}

///|
fn ranking_table_markdown(ranking : Array[RankEntry]) -> String {
  let out = StringBuilder()
  out.write_string(
    "| 名次 | 广告组/素材 | 展示 | 点击 | 花费 | 收入 | 点击率 | 每次点击成本 | 收入回报 | 平台重点指标 | 提醒 |\n",
  )
  out.write_string(
    "| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- | --- |\n",
  )
  let mut i = 0
  while i < ranking.length() {
    let entry = ranking[i]
    let metrics = entry_metrics(entry)
    out.write_string(
      "| " +
      (i + 1).to_string() +
      " | " +
      escape_pipe(entry.group) +
      " | " +
      format_number(entry.impressions) +
      " | " +
      format_number(entry.clicks) +
      " | " +
      format_fixed(entry.spend, 2) +
      " | " +
      format_fixed(entry.revenue, 2) +
      " | " +
      percent_text(metrics.ctr) +
      "（第" +
      entry.rank_ctr.to_string() +
      "） | " +
      fixed_text(metrics.cpc) +
      "（第" +
      entry.rank_cpc.to_string() +
      "） | " +
      fixed_text(metrics.roas) +
      "（第" +
      entry.rank_roas.to_string() +
      "） | " +
      focus_text(entry) +
      " | " +
      (if entry.flags.length() == 0 {
        "—"
      } else {
        "🔴 " + join_text(entry.flags, "；")
      }) +
      " |\n",
    )
    i += 1
  }
  out.to_string()
}

///|
/// Ranking tables, one block per platform with its own focus
/// stated up front; a single generic export keeps the plain table.
pub fn ranking_to_markdown(insights : Insights) -> String {
  if insights.platforms.length() == 1 &&
    insights.platforms[0].platform == "" {
    return ranking_table_markdown(insights.ranking)
  }
  let out = StringBuilder()
  let mut first = true
  for block in insights.platforms {
    if !first {
      out.write_string("\n")
    }
    first = false
    out.write_string(
      "### " +
      platform_display_name(block.platform) +
      currency_suffix(block.currency) +
      "排行榜（" +
      block.focus +
      "）\n",
    )
    out.write_string(ranking_table_markdown(block.ranking))
  }
  out.to_string()
}

///|
fn join_text(parts : Array[String], sep : String) -> String {
  let out = StringBuilder()
  let mut first = true
  for part in parts {
    if !first {
      out.write_string(sep)
    }
    first = false
    out.write_string(part)
  }
  out.to_string()
}

///|
fn alerts_json(alerts : Array[Alert]) -> String {
  let out = StringBuilder()
  out.write_string("[")
  let mut first = true
  for alert in alerts {
    if !first {
      out.write_char(',')
    }
    first = false
    out.write_string("{\"kind\":")
    out.write_string(json_string(alert.kind))
    out.write_string(",\"group\":")
    out.write_string(json_string(alert.group))
    out.write_string(",\"platform\":")
    out.write_string(json_string(alert.platform))
    out.write_string(",\"currency\":")
    out.write_string(json_string(alert.currency))
    out.write_string(",\"date\":")
    out.write_string(json_string(alert.date))
    out.write_string(",\"message\":")
    out.write_string(json_string(alert.message))
    out.write_char('}')
  }
  out.write_string("]")
  out.to_string()
}

///|
fn ranking_json(ranking : Array[RankEntry]) -> String {
  let out = StringBuilder()
  out.write_string("[")
  let mut first = true
  for entry in ranking {
    if !first {
      out.write_char(',')
    }
    first = false
    let metrics = entry_metrics(entry)
    let (focus_label, focus_value, _, focus_is_percent) = focus_metric(entry)
    out.write_string("{\"group\":")
    out.write_string(json_string(entry.group))
    out.write_string(",\"platform\":")
    out.write_string(json_string(entry.platform))
    out.write_string(",\"currency\":")
    out.write_string(json_string(entry.currency))
    out.write_string(",\"category\":")
    out.write_string(json_string(entry.category))
    out.write_string(",\"impressions\":")
    out.write_string(format_number(entry.impressions))
    out.write_string(",\"clicks\":")
    out.write_string(format_number(entry.clicks))
    out.write_string(",\"spend\":")
    out.write_string(format_number(entry.spend))
    out.write_string(",\"revenue\":")
    out.write_string(format_number(entry.revenue))
    out.write_string(",\"conversions\":")
    out.write_string(format_number(entry.conversions))
    out.write_string(",\"orders\":")
    out.write_string(format_number(entry.orders))
    out.write_string(",\"add_to_cart\":")
    out.write_string(format_number(entry.add_to_cart))
    out.write_string(",\"favorites\":")
    out.write_string(format_number(entry.favorites))
    out.write_string(",\"interactions\":")
    out.write_string(format_number(entry.interactions))
    out.write_string(",\"video_views\":")
    out.write_string(format_number(entry.video_views))
    out.write_string(",\"video_3s\":")
    out.write_string(format_number(entry.video_3s))
    out.write_string(",\"video_complete\":")
    out.write_string(format_number(entry.video_complete))
    out.write_string(",\"checkouts\":")
    out.write_string(format_number(entry.checkouts))
    out.write_string(",\"video_2s\":")
    out.write_string(format_number(entry.video_2s))
    out.write_string(",\"video_6s\":")
    out.write_string(format_number(entry.video_6s))
    out.write_string(",\"ctr\":")
    out.write_string(json_metric(metrics.ctr))
    out.write_string(",\"cpc\":")
    out.write_string(json_metric(metrics.cpc))
    out.write_string(",\"roas\":")
    out.write_string(json_metric(metrics.roas))
    out.write_string(",\"focus_label\":")
    out.write_string(json_string(focus_label))
    out.write_string(",\"focus_value\":")
    out.write_string(json_metric(focus_value))
    out.write_string(",\"focus_is_percent\":")
    out.write_string(if focus_is_percent { "true" } else { "false" })
    out.write_string(",\"rank_ctr\":")
    out.write_string(entry.rank_ctr.to_string())
    out.write_string(",\"rank_cpc\":")
    out.write_string(entry.rank_cpc.to_string())
    out.write_string(",\"rank_roas\":")
    out.write_string(entry.rank_roas.to_string())
    out.write_string(",\"ctr_early\":")
    out.write_string(json_metric(entry.ctr_early))
    out.write_string(",\"ctr_late\":")
    out.write_string(json_metric(entry.ctr_late))
    out.write_string(",\"flags\":[")
    let mut first_flag = true
    for flag in entry.flags {
      if !first_flag {
        out.write_char(',')
      }
      first_flag = false
      out.write_string(json_string(flag))
    }
    out.write_string("]}")
  }
  out.write_string("]")
  out.to_string()
}

///|
/// Structured JSON: per-platform blocks (focus, ranking, alerts,
/// paste-ready markdown) plus the concatenated ranking/alerts.
pub fn insights_to_json(insights : Insights) -> String {
  let out = StringBuilder()
  out.write_string("{\"alerts\":")
  out.write_string(alerts_json(insights.alerts))
  out.write_string(",\"ranking\":")
  out.write_string(ranking_json(insights.ranking))
  out.write_string(",\"platforms\":[")
  let mut first = true
  for block in insights.platforms {
    if !first {
      out.write_char(',')
    }
    first = false
    out.write_string("{\"platform\":")
    out.write_string(json_string(block.platform))
    out.write_string(",\"display_name\":")
    out.write_string(json_string(platform_display_name(block.platform)))
    out.write_string(",\"currency\":")
    out.write_string(json_string(block.currency))
    out.write_string(",\"category\":")
    out.write_string(json_string(block.category))
    out.write_string(",\"focus\":")
    out.write_string(json_string(block.focus))
    out.write_string(",\"primary_metric\":")
    out.write_string(json_string(block.primary_metric))
    out.write_string(",\"alerts\":")
    out.write_string(alerts_json(block.alerts))
    out.write_string(",\"ranking\":")
    out.write_string(ranking_json(block.ranking))
    out.write_string(",\"alerts_markdown\":")
    out.write_string(json_string(alerts_list_markdown(block.alerts)))
    out.write_string(",\"ranking_markdown\":")
    out.write_string(json_string(ranking_table_markdown(block.ranking)))
    out.write_char('}')
  }
  out.write_string("]}")
  out.to_string()
}
