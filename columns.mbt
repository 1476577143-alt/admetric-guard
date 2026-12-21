///|
/// Multi-platform column recognition and report merging.
///
/// Meta, TikTok and Google exports name the same numbers differently
/// ("Amount spent (USD)" vs "Cost" vs 消耗金额, "Link clicks" vs
/// 点击次数, ...). This module recognises the common export headers
/// of the three platforms (plus Chinese headers) and rewrites any of
/// them into one canonical CSV:
///   date,campaign,impressions,clicks,spend,revenue,conversions,platform
/// so validation, summaries, ranking and alerts all run on one shape.
/// Several files merge into a single canonical table; the campaign
/// name is prefixed with its platform ("Meta · 单只款") so identical
/// names from different platforms never silently merge.

///|
/// Canonical field -> recognised export headers. Matching ignores
/// case, spaces, underscores, hyphens, dots and parentheses, so
/// "Amount spent (USD)", "amount_spent" and "AmountSpent" all match.
fn column_aliases(field : String) -> Array[String] {
  match field {
    "date" =>
      [
        "date", "day", "reporting starts", "reporting start", "日期", "投放日期",
        "数据日期",
      ]
    "campaign" =>
      [
        "campaign", "campaign name", "ad group", "adgroup", "ad group name", "ad set name",
        "adset name", "group", "广告组", "广告组名称", "广告系列", "广告系列名称",
        "系列名称", "广告计划", "广告计划名称", "推广计划", "推广计划名称",
      ]
    "impressions" =>
      [
        "impressions", "impr", "impression", "展示", "展示量", "展示次数",
        "曝光", "曝光量", "曝光次数",
      ]
    "clicks" =>
      [
        "clicks", "link clicks", "clicks all", "all clicks", "点击", "点击量",
        "点击次数", "链接点击", "链接点击次数",
      ]
    "spend" =>
      [
        "spend", "cost", "amount spent", "amount spent usd", "amount spent cny",
        "total cost", "花费", "消耗", "费用", "花费金额", "消耗金额",
        "总花费", "广告花费",
      ]
    "revenue" =>
      [
        "revenue", "conversion value", "conversions value", "total conversion value",
        "purchase conversion value", "purchases conversion value", "收入", "转化价值",
        "购买转化价值", "总收入", "成交金额",
      ]
    "conversions" =>
      [
        "conversions", "conversion", "purchases", "purchase", "add to cart", "adds to cart",
        "addtocart", "转化", "转化次数", "购买", "购买次数", "加购",
        "加购次数", "成交订单数", "订单数",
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
      c != '）' {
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
  let aliases = column_aliases(field).map(fn(a) { header_key(a) })
  let mut i = 0
  while i < headers.length() {
    if aliases.contains(header_key(headers[i])) {
      return i
    }
    i += 1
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
  if has("amount spent") ||
    has("link clicks") ||
    has("ad set name") ||
    has("reporting starts") {
    "Meta"
  } else if has("广告计划名称") ||
    has("消耗金额") ||
    has("展示次数") ||
    has("点击次数") {
    "TikTok"
  } else if has("cost") &&
    (
      has("impr") ||
      has("ad group") ||
      has("conv value") ||
      has("conversions value")
    ) {
    "Google"
  } else {
    ""
  }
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
  "date,campaign,impressions,clicks,spend,revenue,conversions,platform"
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
  if date_col < 0 || impressions_col < 0 || clicks_col < 0 || spend_col < 0 {
    return input
  }
  let revenue_col = field_column(headers, "revenue")
  let conversions_col = field_column(headers, "conversions")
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
    if prefix_platform && platform != "" && campaign != "" {
      campaign = platform + " · " + campaign
    }
    let fields = [
      normalize_date(cell(row, date_col)),
      campaign,
      cell(row, impressions_col),
      cell(row, clicks_col),
      cell(row, spend_col),
      if revenue_col >= 0 {
        cell(row, revenue_col)
      } else {
        ""
      },
      if conversions_col >= 0 {
        cell(row, conversions_col)
      } else {
        ""
      },
      platform,
    ]
    out.write_char('\n')
    out.write_string(join_csv_row(fields))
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
  let t = trim_field(text)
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
