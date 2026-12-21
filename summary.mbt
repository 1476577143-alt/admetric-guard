///|
/// Period summaries for weekly / monthly / quarterly / yearly reports.
///
/// Rows are bucketed by the date column into weeks (starting Monday),
/// months, quarters or years, then aggregated per ad group
/// (campaign / ad group column). Before aggregating, the existing
/// quality check runs over the same CSV; rows whose numbers cannot be
/// trusted (missing, invalid, negative, clicks with zero impressions,
/// bad date) are skipped from the totals and listed as issues, so a
/// dirty export never silently pollutes a report.

///|
pub(all) enum Granularity {
  Week
  Month
  Quarter
  Year
} derive(Eq, Debug)

///|
pub(all) struct GroupSummary {
  period : String
  group : String
  platform : String
  currency : String
  category : String
  mut impressions : Double
  mut clicks : Double
  mut spend : Double
  mut revenue : Double
  mut orders : Double
  mut add_to_cart : Double
  mut favorites : Double
  mut interactions : Double
} derive(Debug)

///|
pub(all) struct SummaryReport {
  granularity : Granularity
  groups : Array[GroupSummary]
  issues : Array[Issue]
  skipped_rows : Int
} derive(Debug)

///|
/// Aggregate CSV text by period and ad group.
///
/// Expected columns (aliases in brackets): date [day, 日期],
/// campaign [campaign_name, ad_group, adgroup, ad_group_name, group,
/// 广告组, 广告组名称, 广告系列, 系列名称], impressions [impr, 展示,
/// 展示量], clicks [点击], spend [cost, 花费, 消耗],
/// revenue [收入, 转化价值] (optional).
pub fn summarize_csv(
  input : String,
  granularity : Granularity,
) -> SummaryReport {
  // Quality check first. duplicate_date / date_gap from the plain
  // validator assume one row per day, which is wrong for multi-group
  // exports, so those two kinds are replaced by a per-group check below.
  let checked = validate_csv(input)
  let issues : Array[Issue] = []
  for issue in checked.issues {
    if issue.kind != "duplicate_date" && issue.kind != "date_gap" {
      issues.push(issue)
    }
  }
  let rows = parse_csv(input)
  let groups : Array[GroupSummary] = []
  let mut skipped = 0
  if rows.length() == 0 {
    return { granularity, groups, issues, skipped_rows: 0 }
  }
  let headers = rows[0]
  let date_col = field_column(headers, "date")
  let group_col = field_column(headers, "campaign")
  let impressions_col = field_column(headers, "impressions")
  let clicks_col = field_column(headers, "clicks")
  let spend_col = field_column(headers, "spend")
  let revenue_col = field_column(headers, "revenue")
  let orders_col = field_column(headers, "orders")
  let cart_col = field_column(headers, "add_to_cart")
  let favorites_col = field_column(headers, "favorites")
  let interactions_col = field_column(headers, "interactions")
  let platform_col = exact_col(headers, "platform")
  let currency_col = exact_col(headers, "currency")
  let category_col = exact_col(headers, "category")
  if group_col < 0 {
    issues.push({
      row: 1,
      kind: "missing_column",
      field: "campaign",
      reported: "",
      computed: "",
      message: "no campaign/ad group column; all rows grouped together",
    })
  }
  let seen_group_dates : Array[String] = []
  let mut r = 1
  while r < rows.length() {
    let row = rows[r]
    let row_no = r + 1
    let date_text = cell(row, date_col)
    let period = period_of(date_text, granularity)
    let group_name = if group_col < 0 {
      "全部广告"
    } else {
      let name = cell(row, group_col)
      if name == "" {
        issues.push(missing_value(row_no, "campaign"))
        "未命名广告组"
      } else {
        name
      }
    }
    let impressions = usable_number(row, impressions_col)
    let clicks = usable_number(row, clicks_col)
    let spend = usable_number(row, spend_col)
    let revenue = if revenue_col < 0 || cell(row, revenue_col) == "" {
      Some(0.0)
    } else {
      usable_number(row, revenue_col)
    }
    match (period, impressions, clicks, spend, revenue) {
      (Some(period_key), Some(imp), Some(clk), Some(sp), Some(rev)) => {
        if imp == 0.0 && clk > 0.0 {
          skipped += 1
        } else {
          let group_date = group_name + "|" + date_text
          if seen_group_dates.contains(group_date) {
            issues.push({
              row: row_no,
              kind: "duplicate_group_date",
              field: "date",
              reported: date_text,
              computed: "",
              message: "group '" +
              group_name +
              "' has more than one row on " +
              date_text,
            })
          } else {
            seen_group_dates.push(group_date)
          }
          let bucket = find_bucket(
            groups,
            period_key,
            group_name,
            cell(row, platform_col),
            cell(row, currency_col),
            cell(row, category_col),
          )
          bucket.impressions += imp
          bucket.clicks += clk
          bucket.spend += sp
          bucket.revenue += rev
          bucket.orders += optional_number(row, orders_col)
          bucket.add_to_cart += optional_number(row, cart_col)
          bucket.favorites += optional_number(row, favorites_col)
          bucket.interactions += optional_number(row, interactions_col)
        }
      }
      _ => skipped += 1
    }
    r += 1
  }
  sort_groups(groups)
  { granularity, groups, issues, skipped_rows: skipped }
}

///|
/// Metrics for one aggregated bucket, recomputed from the totals
/// (never averaged from daily ratios).
pub fn group_metrics(group : GroupSummary) -> Metrics {
  compute_metrics(group.impressions, group.clicks, group.spend, group.revenue)
}

///|
pub fn granularity_name(granularity : Granularity) -> String {
  match granularity {
    Week => "week"
    Month => "month"
    Quarter => "quarter"
    Year => "year"
  }
}

///|
pub fn granularity_label(granularity : Granularity) -> String {
  match granularity {
    Week => "周报"
    Month => "月报"
    Quarter => "季报"
    Year => "年报"
  }
}

///|
/// Markdown table ready to paste into a weekly/monthly report,
/// with a totals row and the quality-check issues listed below.
pub fn summary_to_markdown(report : SummaryReport) -> String {
  let out = StringBuilder()
  out.write_string(
    "| 时间段 | 广告组 | 展示 | 点击 | 花费 | 收入 | 点击率 | 每次点击成本 | 千次展示成本 | 收入回报 |\n",
  )
  out.write_string("| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |\n")
  for group in report.groups {
    out.write_string(markdown_row(group.period, group.group, group))
    out.write_char('\n')
  }
  // Totals are per currency: CNY and USD are never added together.
  let currencies : Array[String] = []
  for group in report.groups {
    if !currencies.contains(group.currency) {
      currencies.push(group.currency)
    }
  }
  for currency in currencies {
    let total : GroupSummary = {
      period: "合计",
      group: "",
      platform: "",
      currency,
      category: "",
      impressions: 0.0,
      clicks: 0.0,
      spend: 0.0,
      revenue: 0.0,
      orders: 0.0,
      add_to_cart: 0.0,
      favorites: 0.0,
      interactions: 0.0,
    }
    let has_ad_platform = report.groups.any(fn(g) {
      g.currency == currency && g.platform != "Shopify" && g.platform != ""
    })
    for group in report.groups {
      if group.currency == currency {
        total.impressions += group.impressions
        total.clicks += group.clicks
        total.spend += group.spend
        // Store sales (Shopify) are not added into attributed
        // revenue: the same order may already be claimed by an
        // ad platform. They are reported separately via MER.
        if !(has_ad_platform && group.platform == "Shopify") {
          total.revenue += group.revenue
        }
        total.orders += group.orders
        total.add_to_cart += group.add_to_cart
        total.favorites += group.favorites
        total.interactions += group.interactions
      }
    }
    let label = if currencies.length() <= 1 || currency == "" {
      "合计"
    } else {
      "合计（" + currency + "）"
    }
    out.write_string(markdown_row(label, "", total))
    out.write_char('\n')
  }
  if currencies.length() > 1 {
    out.write_string("\n人民币与美元分开合计，不混算。")
  }
  let platform_names : Array[String] = []
  for group in report.groups {
    if group.platform != "" && !platform_names.contains(group.platform) {
      platform_names.push(group.platform)
    }
  }
  if platform_names.length() > 1 {
    out.write_string(
      "\n注：合计收入为各广告平台归因收入之和，同一订单可能被多个平台重复归因，不等同店铺实际销售额；店铺销售额与 MER 见总览。",
    )
  }
  out.write_string(
    "\n口径：周报按周一至周日（跨月周归入周一所在周），" +
    "点击率/点击成本/千次展示成本/收入回报均以汇总总量重算，不取日均值平均。",
  )
  if report.skipped_rows > 0 {
    out.write_string(
      "\n\n自动整理：" +
      report.skipped_rows.to_string() +
      " 行待整理，未计入汇总（详见下方待整理行）。",
    )
  }
  if report.issues.length() > 0 {
    out.write_string("\n\n待整理行：")
    for issue in report.issues {
      out.write_string(
        "\n- 第 " +
        issue.row.to_string() +
        " 行：" +
        friendly_issue(issue),
      )
    }
  } else {
    out.write_string("\n\n自动整理：全部行已整理入表。")
  }
  out.to_string()
}

///|
/// Structured JSON: granularity, per-group totals with recomputed
/// metrics (null when a denominator is zero), skipped row count
/// and the quality-check issues.
pub fn summary_to_json(report : SummaryReport) -> String {
  let out = StringBuilder()
  out.write_string("{\"granularity\":")
  out.write_string(json_string(granularity_name(report.granularity)))
  out.write_string(",\"skipped_rows\":")
  out.write_string(report.skipped_rows.to_string())
  out.write_string(",\"groups\":[")
  let mut first = true
  for group in report.groups {
    if !first {
      out.write_char(',')
    }
    first = false
    let metrics = group_metrics(group)
    out.write_string("{\"period\":")
    out.write_string(json_string(group.period))
    out.write_string(",\"group\":")
    out.write_string(json_string(group.group))
    out.write_string(",\"impressions\":")
    out.write_string(format_number(group.impressions))
    out.write_string(",\"clicks\":")
    out.write_string(format_number(group.clicks))
    out.write_string(",\"spend\":")
    out.write_string(format_number(group.spend))
    out.write_string(",\"revenue\":")
    out.write_string(format_number(group.revenue))
    out.write_string(",\"platform\":")
    out.write_string(json_string(group.platform))
    out.write_string(",\"currency\":")
    out.write_string(json_string(group.currency))
    out.write_string(",\"category\":")
    out.write_string(json_string(group.category))
    out.write_string(",\"orders\":")
    out.write_string(format_number(group.orders))
    out.write_string(",\"add_to_cart\":")
    out.write_string(format_number(group.add_to_cart))
    out.write_string(",\"favorites\":")
    out.write_string(format_number(group.favorites))
    out.write_string(",\"interactions\":")
    out.write_string(format_number(group.interactions))
    out.write_string(",\"ctr\":")
    out.write_string(json_metric(metrics.ctr))
    out.write_string(",\"cpc\":")
    out.write_string(json_metric(metrics.cpc))
    out.write_string(",\"cpm\":")
    out.write_string(json_metric(metrics.cpm))
    out.write_string(",\"roas\":")
    out.write_string(json_metric(metrics.roas))
    out.write_char('}')
  }
  out.write_string("],\"issue_count\":")
  out.write_string(report.issues.length().to_string())
  out.write_string(",\"issues\":[")
  first = true
  for issue in report.issues {
    if !first {
      out.write_char(',')
    }
    first = false
    out.write_string("{\"row\":")
    out.write_string(issue.row.to_string())
    out.write_string(",\"kind\":")
    out.write_string(json_string(issue.kind))
    out.write_string(",\"field\":")
    out.write_string(json_string(issue.field))
    out.write_string(",\"message\":")
    out.write_string(json_string(issue.message))
    out.write_char('}')
  }
  out.write_string("]}")
  out.to_string()
}

///|
fn markdown_row(period : String, name : String, group : GroupSummary) -> String {
  let metrics = group_metrics(group)
  "| " +
  period +
  " | " +
  escape_pipe(name) +
  " | " +
  format_number(group.impressions) +
  " | " +
  format_number(group.clicks) +
  " | " +
  format_fixed(group.spend, 2) +
  " | " +
  format_fixed(group.revenue, 2) +
  " | " +
  percent_text(metrics.ctr) +
  " | " +
  fixed_text(metrics.cpc) +
  " | " +
  fixed_text(metrics.cpm) +
  " | " +
  fixed_text(metrics.roas) +
  " |"
}

///|
fn percent_text(value : Double?) -> String {
  match value {
    Some(v) => format_fixed(v * 100.0, 2) + "%"
    None => "-"
  }
}

///|
fn fixed_text(value : Double?) -> String {
  match value {
    Some(v) => format_fixed(v, 2)
    None => "-"
  }
}

///|
fn json_metric(value : Double?) -> String {
  match value {
    Some(v) => format_number(v)
    None => "null"
  }
}

///|
/// Fixed decimal places, rounded half up (values here are non-negative).
fn format_fixed(x : Double, places : Int) -> String {
  let mut factor = 1.0
  let mut i = 0
  while i < places {
    factor *= 10.0
    i += 1
  }
  let scaled = (x * factor + 0.5).to_int64()
  let factor_int = factor.to_int64()
  let int_part = scaled / factor_int
  let mut frac = (scaled % factor_int).to_int()
  if places == 0 {
    return int_part.to_string()
  }
  let digits : Array[Char] = []
  let mut divisor = factor_int.to_int() / 10
  while divisor >= 1 {
    digits.push("0123456789".to_array()[frac / divisor])
    frac = frac % divisor
    divisor = divisor / 10
  }
  let out = StringBuilder()
  out.write_string(int_part.to_string())
  out.write_char('.')
  for d in digits {
    out.write_char(d)
  }
  out.to_string()
}

///|
fn escape_pipe(s : String) -> String {
  let out = StringBuilder()
  for c in s.to_array() {
    if c == '|' {
      out.write_string("\\|")
    } else {
      out.write_char(c)
    }
  }
  out.to_string()
}

///|
/// A numeric cell usable for totals: present, parseable, non-negative.
/// The validator has already recorded the matching issue.
fn optional_number(row : Array[String], col : Int) -> Double {
  if col < 0 || cell(row, col) == "" {
    0.0
  } else {
    match usable_number(row, col) {
      Some(v) => v
      None => 0.0
    }
  }
}

///|
fn usable_number(row : Array[String], col : Int) -> Double? {
  if col < 0 {
    return None
  }
  match parse_number(cell(row, col)) {
    Some(value) => if value < 0.0 { None } else { Some(value) }
    None => None
  }
}

///|
fn find_bucket(
  groups : Array[GroupSummary],
  period : String,
  group : String,
  platform : String,
  currency : String,
  category : String,
) -> GroupSummary {
  for bucket in groups {
    if bucket.period == period && bucket.group == group &&
      bucket.platform == platform && bucket.currency == currency {
      return bucket
    }
  }
  let bucket : GroupSummary = {
    period,
    group,
    platform,
    currency,
    category,
    impressions: 0.0,
    clicks: 0.0,
    spend: 0.0,
    revenue: 0.0,
    orders: 0.0,
    add_to_cart: 0.0,
    favorites: 0.0,
    interactions: 0.0,
  }
  groups.push(bucket)
  bucket
}

///|
fn sort_groups(groups : Array[GroupSummary]) -> Unit {
  let mut i = 1
  while i < groups.length() {
    let mut j = i
    while j > 0 && group_before(groups[j], groups[j - 1]) {
      let tmp = groups[j]
      groups[j] = groups[j - 1]
      groups[j - 1] = tmp
      j -= 1
    }
    i += 1
  }
}

///|
fn group_before(a : GroupSummary, b : GroupSummary) -> Bool {
  if a.period != b.period {
    a.period < b.period
  } else {
    a.group < b.group
  }
}

///|
/// Period key for a YYYY-MM-DD date: week = Monday of that week
/// ("2026-11-30起一周"), month = "2026-12", quarter = "2026-Q4",
/// year = "2026". None for malformed dates.
fn period_of(date_text : String, granularity : Granularity) -> String? {
  let parts = split_char(date_text, '-')
  if parts.length() != 3 {
    return None
  }
  match (parse_uint(parts[0]), parse_uint(parts[1]), parse_uint(parts[2])) {
    (Some(year), Some(month), Some(_day)) => {
      if month < 1 || month > 12 {
        return None
      }
      match granularity {
        Year => Some(year.to_string())
        Month => Some(year.to_string() + "-" + pad2(month))
        Quarter =>
          Some(year.to_string() + "-Q" + ((month - 1) / 3 + 1).to_string())
        Week => {
          match parse_date(date_text) {
            Some(ordinal) => {
              // parse_date counts from the civil epoch; shift to
              // days since 1970-01-01 (a Thursday) for weekday math.
              let z = ordinal - 719468
              let monday_based = ((z + 3) % 7 + 7) % 7
              let monday = z - monday_based
              let (y, m, d) = civil_from_days(monday)
              Some(
                y.to_string() +
                "-" +
                pad2(m) +
                "-" +
                pad2(d) +
                "起一周",
              )
            }
            None => None
          }
        }
      }
    }
    _ => None
  }
}

///|
/// Inverse of days_from_civil (Howard Hinnant's algorithm):
/// days since 1970-01-01 -> (year, month, day).
fn civil_from_days(z_in : Int) -> (Int, Int, Int) {
  let z = z_in + 719468
  let era = (if z >= 0 { z } else { z - 146096 }) / 146097
  let doe = z - era * 146097
  let yoe = (doe - doe / 1460 + doe / 36524 - doe / 146096) / 365
  let y = yoe + era * 400
  let doy = doe - (365 * yoe + yoe / 4 - yoe / 100)
  let mp = (5 * doy + 2) / 153
  let d = doy - (153 * mp + 2) / 5 + 1
  let m = if mp < 10 { mp + 3 } else { mp - 9 }
  (if m <= 2 { y + 1 } else { y }, m, d)
}

///|
fn pad2(n : Int) -> String {
  if n < 10 {
    "0" + n.to_string()
  } else {
    n.to_string()
  }
}

///|
/// Plain-language reason a row is set aside for tidying. Wording is
/// deliberately neutral: exports simply arrive in different shapes,
/// nothing here implies the platform's numbers are wrong.
fn friendly_issue(issue : Issue) -> String {
  match issue.kind {
    "missing_value" => issue.field + " 这一格是空的，先放一边待整理"
    "missing_column" => "没找到广告组这一列，全部行先归到一组"
    "duplicate_group_date" => "同一广告组同一天有多行，汇总时已合并计算"
    "negative_value" => issue.field + " 是负数，先放一边待整理"
    "invalid_number" => issue.field + " 不是数字格式，先放一边待整理"
    "invalid_date" => "日期格式没认出来，先放一边待整理"
    "clicks_without_impressions" => "有点击但展示为 0，先放一边待整理"
    "metric_mismatch" => issue.field + " 与重算结果不一致，以重算为准"
    _ => issue.message
  }
}
