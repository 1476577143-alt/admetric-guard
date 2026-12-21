///|
/// Per-platform analysis profiles.
///
/// Every platform is judged by what actually matters there, not by
/// one shared template: 千川 lives on live/short-video deal cost,
/// 小红书聚光 on interactions, favourites and seeding conversions,
/// Amazon on advertising cost of sales, Shopify on order conversion,
/// and so on. `platform_profile` is the single source of that
/// wording; detection (columns.mbt), ranking/alerts (insights.mbt),
/// the web page and the README all read from it.

///|
pub(all) struct PlatformProfile {
  name : String
  category : String
  currency : String
  focus : String
  primary_metric : String
} derive(Debug)

///|
/// All platforms with dedicated recognition + analysis, domestic
/// and overseas, paid traffic and e-commerce.
pub fn supported_platforms() -> Array[String] {
  [
    "巨量千川", "巨量引擎", "磁力引擎", "腾讯广告", "小红书聚光", "百度营销",
    "淘宝万相台", "京东京准通", "拼多多", "Meta", "TikTok Ads", "Google Ads",
    "Amazon Ads", "Shopee Ads", "Lazada Sponsored", "Shopify",
  ]
}

///|
pub fn platform_profile(name : String) -> PlatformProfile {
  match name {
    "巨量千川" =>
      {
        name,
        category: "直播/短视频电商",
        currency: "CNY",
        focus: "看直播与短视频的成交成本、支付 ROI 和成交订单；花费涨了先看成交有没有跟上",
        primary_metric: "deal_cost",
      }
    "巨量引擎" =>
      {
        name,
        category: "信息流投流",
        currency: "CNY",
        focus: "看素材衰退（点击率与 3 秒播放率前后段对比）和转化成本；素材疲劳先换新再谈加预算",
        primary_metric: "conversion_cost",
      }
    "磁力引擎" =>
      {
        name,
        category: "直播投流",
        currency: "CNY",
        focus: "看直播观看人数到转化的漏斗：观看多、转化少先查直播间承接，再看转化成本",
        primary_metric: "live_conversion_rate",
      }
    "腾讯广告" =>
      {
        name,
        category: "社交投流",
        currency: "CNY",
        focus: "看曝光到点击再到转化的漏斗和转化成本；曝光大点击少先查定向与素材首图",
        primary_metric: "conversion_cost",
      }
    "小红书聚光" =>
      {
        name,
        category: "种草投流",
        currency: "CNY",
        focus: "看互动率与种草转化：互动量通常已包含收藏，收藏单列展示、不与互动相加，避免重复计算",
        primary_metric: "interaction_rate",
      }
    "百度营销" =>
      {
        name,
        category: "搜索广告",
        currency: "CNY",
        focus: "按关键词看点击成本和点击到转化的转化率；贵词无转化先降价或暂停",
        primary_metric: "keyword_conversion_rate",
      }
    "淘宝万相台" =>
      {
        name,
        category: "电商广告",
        currency: "CNY",
        focus: "看投入产出比、成交金额与成交笔数，再看加购收藏有没有转成成交",
        primary_metric: "roas",
      }
    "京东京准通" =>
      {
        name,
        category: "电商广告",
        currency: "CNY",
        focus: "看投产比、成交订单量和单均花费，再看加购收藏的成交转化",
        primary_metric: "roas",
      }
    "拼多多" =>
      {
        name,
        category: "电商广告",
        currency: "CNY",
        focus: "看投入产出比、交易额与成交笔数；平均点击花费涨了先看交易额跟没跟上",
        primary_metric: "roas",
      }
    "Meta" =>
      {
        name,
        category: "海外信息流",
        currency: "USD",
        focus: "销售目标先看 Purchase ROAS 与 Cost per Purchase（购买成本）和购买量；加购→结账→购买是事件计数、未必同一批用户，只作辅助诊断",
        primary_metric: "purchase_roas",
      }
    "TikTok Ads" | "TikTok" =>
      {
        name: "TikTok Ads",
        category: "海外短视频投流",
        currency: "USD",
        focus: "看视频播放与转化：按报表实际列看 2 秒/6 秒播放率与完播率（无对应字段不判断，不套 3 秒标准）；播放高转化低先查落地页",
        primary_metric: "video_conversion_rate",
      }
    "Google Ads" | "Google" =>
      {
        name: "Google Ads",
        category: "搜索广告",
        currency: "USD",
        focus: "完整支持 Search 关键词报表（按关键词看点击成本与转化率，官方转化率=转化/可追踪转化的互动，报表以点击近似）；Shopping/Performance Max/Display/Video 先做基础汇总",
        primary_metric: "keyword_conversion_rate",
      }
    "Amazon Ads" =>
      {
        name,
        category: "跨境电商广告",
        currency: "USD",
        focus: "看广告销售占比（ACOS）和订单数：占比越低越健康，订单涨了再谈扩量",
        primary_metric: "acos",
      }
    "Shopee Ads" =>
      {
        name,
        category: "跨境电商广告",
        currency: "USD",
        focus: "看订单数与投入产出比（GMV/花费），再看加购有没有转成订单",
        primary_metric: "roas",
      }
    "Lazada Sponsored" =>
      {
        name,
        category: "跨境电商广告",
        currency: "USD",
        focus: "看订单数与投入产出比，再看加购到订单的转化",
        primary_metric: "roas",
      }
    "Shopify" =>
      {
        name,
        category: "独立站",
        currency: "USD",
        focus: "看订单数/会话数（每百次会话订单数，不等同 Shopify 官方店铺转化率）、订单数和客单价；流量没掉订单掉了先查结账环节",
        primary_metric: "orders_per_session",
      }
    _ =>
      {
        name: if name == "" { "通用报表" } else { name },
        category: "通用报表",
        currency: "",
        focus: "看点击率、每次点击成本和收入回报",
        primary_metric: "roas",
      }
  }
}

///|
/// Display name used in group prefixes and section headings.
/// Historical short names (TikTok / Google) stay as detected so
/// existing merged tables keep their labels.
pub fn platform_display_name(name : String) -> String {
  if name == "" {
    "通用报表"
  } else {
    name
  }
}
