///|
/// One-call analysis for the web entry: burn alerts, creative
/// ranking, weekly / monthly / quarterly / yearly summaries and
/// the 待整理行 list, as one JSON document. The browser page calls
/// this through the MoonBit JS backend, so the web version runs
/// exactly the same core logic as the library and the CLI demo.
///
/// Shape:
/// {
///   "insights": { "alerts": [...], "ranking": [...],
///                 "alerts_markdown": "...", "ranking_markdown": "..." },
///   "summaries": { "week": {...}, "month": {...},
///                  "quarter": {...}, "year": {...} },
///   "validation": { ... }
/// }
pub fn analyze_csv_json(input : String) -> String {
  analyze_csv_json_with_targets(input, 0.0, 0.0)
}

///|
pub fn analyze_csv_json_with_targets(
  input : String,
  target_cpa : Double,
  target_roas : Double,
) -> String {
  analyze_canonical_json(normalize_csv(input), target_cpa, target_roas)
}

///|
/// Analyse several exports at once (Meta + TikTok + Google files
/// dropped together). Files arrive joined by a separator line the
/// web page inserts; they are merged into one canonical table
/// first, then analysed as a whole.
pub fn analyze_csvs_json(joined : String) -> String {
  analyze_csvs_json_with_targets(joined, 0.0, 0.0)
}

///|
pub fn analyze_csvs_json_with_targets(
  joined : String,
  target_cpa : Double,
  target_roas : Double,
) -> String {
  let parts = split_joined(joined)
  if parts.length() <= 1 {
    return analyze_csv_json_with_targets(joined, target_cpa, target_roas)
  }
  analyze_canonical_json(merge_csvs(parts), target_cpa, target_roas)
}

///|
fn split_joined(joined : String) -> Array[String] {
  let separator = "\n@@@ADMETRIC_FILE@@@\n"
  let parts : Array[String] = []
  let chars = joined.to_array()
  let sep = separator.to_array()
  let mut start = 0
  let mut i = 0
  while i + sep.length() <= chars.length() {
    let mut matched = true
    let mut j = 0
    while j < sep.length() {
      if chars[i + j] != sep[j] {
        matched = false
      }
      j += 1
    }
    if matched {
      parts.push(slice_string(chars, start, i))
      i += sep.length()
      start = i
    } else {
      i += 1
    }
  }
  parts.push(slice_string(chars, start, chars.length()))
  parts.filter(fn(p) { trim_field(p) != "" })
}

///|
fn slice_string(chars : Array[Char], start : Int, end : Int) -> String {
  let out = StringBuilder()
  let mut i = start
  while i < end {
    out.write_char(chars[i])
    i += 1
  }
  out.to_string()
}

///|
fn analyze_canonical_json(
  canonical_in : String,
  target_cpa : Double,
  target_roas : Double,
) -> String {
  let (canonical, dedupe_json) = dedupe_canonical(canonical_in)
  let insights = insights_csv_with_targets(canonical, target_cpa, target_roas)
  let out = StringBuilder()
  out.write_string("{\"overview\":")
  out.write_string(overview_json(canonical))
  out.write_string(",\"dedupe\":")
  out.write_string(dedupe_json)
  out.write_string(",\"targets\":{\"target_cpa\":")
  out.write_string(format_number(target_cpa))
  out.write_string(",\"target_roas\":")
  out.write_string(format_number(target_roas))
  out.write_string("},\"insights\":{\"data\":")
  out.write_string(insights_to_json(insights))
  out.write_string(",\"alerts_markdown\":")
  out.write_string(json_string(alerts_to_markdown(insights)))
  out.write_string(",\"ranking_markdown\":")
  out.write_string(json_string(ranking_to_markdown(insights)))
  out.write_string("},\"validation\":")
  out.write_string(report_to_json(validate_csv(canonical)))
  out.write_string(",\"summaries\":{")
  let granularities = [Week, Month, Quarter, Year]
  let mut first = true
  for granularity in granularities {
    if !first {
      out.write_char(',')
    }
    first = false
    let summary = summarize_csv(canonical, granularity)
    out.write_string(json_string(granularity_name(granularity)))
    out.write_string(":{\"data\":")
    out.write_string(summary_to_json(summary))
    out.write_string(",\"markdown\":")
    out.write_string(json_string(summary_to_markdown(summary)))
    out.write_char('}')
  }
  out.write_string("}}")
  out.to_string()
}

///|
/// Exact-duplicate canonical rows are removed once (same file
/// dropped twice / overlapping exports with identical rows), so
/// spend is never counted twice. Same platform+group+date rows
/// with different numbers may be legitimate ad-level rows or a
/// re-export with updated attribution: they are kept, but listed
/// as overlap warnings for the user to check.
fn dedupe_canonical(canonical : String) -> (String, String) {
  let rows = parse_csv(canonical)
  if rows.length() <= 1 {
    return (canonical, "{\"removed_exact\":0,\"overlap_warnings\":[]}")
  }
  let headers = rows[0]
  let date_col = field_column(headers, "date")
  let group_col = field_column(headers, "campaign")
  let platform_col = column_index(
    headers.map(fn(h) { lower(trim_field(h)) }),
    ["platform"],
  )
  let seen_lines : Array[String] = []
  let seen_keys : Array[String] = []
  let warnings : Array[String] = []
  let out = StringBuilder()
  out.write_string(join_csv_row(headers))
  let mut removed = 0
  let mut r = 1
  while r < rows.length() {
    let row = rows[r]
    let line = join_csv_row(row)
    if seen_lines.contains(line) {
      removed += 1
    } else {
      seen_lines.push(line)
      let key = cell(row, platform_col) +
        "|" +
        cell(row, group_col) +
        "|" +
        cell(row, date_col)
      if seen_keys.contains(key) && warnings.length() < 20 {
        let warning = "同平台同广告组同日期有多行且数字不同（" +
          cell(row, platform_col) +
          " · " +
          cell(row, group_col) +
          " · " +
          cell(row, date_col) +
          "）：可能是素材级多行，也可能是重叠日期重复导出；已保留并计入，请核对是否重复累计"
        if !warnings.contains(warning) {
          warnings.push(warning)
        }
      } else if !seen_keys.contains(key) {
        seen_keys.push(key)
      }
      out.write_char('\n')
      out.write_string(line)
    }
    r += 1
  }
  let json = StringBuilder()
  json.write_string("{\"removed_exact\":")
  json.write_string(removed.to_string())
  json.write_string(",\"overlap_warnings\":[")
  let mut first = true
  for warning in warnings {
    if !first {
      json.write_char(',')
    }
    first = false
    json.write_string(json_string(warning))
  }
  json.write_string("]}")
  (out.to_string(), json.to_string())
}

///|
/// Cross-platform overview without double-attribution: ad spend
/// sums across ad platforms, but attributed revenue is shown per
/// platform (the same order can be claimed by Meta and Google),
/// store sales come from Shopify only, and MER = store sales /
/// ad spend in the same currency. No store data -> MER is null
/// and the note says why, instead of inventing a total revenue.
fn overview_json(canonical : String) -> String {
  let rows = parse_csv(canonical)
  let out = StringBuilder()
  out.write_string("{\"by_currency\":[")
  if rows.length() <= 1 {
    out.write_string("],\"note\":\"无数据\"}")
    return out.to_string()
  }
  let headers = rows[0]
  let spend_col = field_column(headers, "spend")
  let revenue_col = field_column(headers, "revenue")
  let platform_col = column_index(
    headers.map(fn(h) { lower(trim_field(h)) }),
    ["platform"],
  )
  let currency_col = column_index(
    headers.map(fn(h) { lower(trim_field(h)) }),
    ["currency"],
  )
  let num = fn(row : Array[String], col : Int) -> Double {
    if col < 0 || cell(row, col) == "" {
      0.0
    } else {
      match parse_number(cell(row, col)) {
        Some(v) => v
        None => 0.0
      }
    }
  }
  let currencies : Array[String] = []
  let mut r = 1
  while r < rows.length() {
    let c = cell(rows[r], currency_col)
    if !currencies.contains(c) {
      currencies.push(c)
    }
    r += 1
  }
  let mut first_currency = true
  for currency in currencies {
    let mut ad_spend = 0.0
    let mut attributed = 0.0
    let mut store_sales = 0.0
    let mut has_store = false
    let platform_revenue : Array[(String, Double)] = []
    let mut i = 1
    while i < rows.length() {
      let row = rows[i]
      if cell(row, currency_col) == currency {
        let platform = cell(row, platform_col)
        if platform == "Shopify" {
          has_store = true
          store_sales += num(row, revenue_col)
        } else {
          ad_spend += num(row, spend_col)
          let rev = num(row, revenue_col)
          attributed += rev
          let mut found = false
          let mut j = 0
          while j < platform_revenue.length() {
            if platform_revenue[j].0 == platform {
              platform_revenue[j] = (platform, platform_revenue[j].1 + rev)
              found = true
            }
            j += 1
          }
          if !found {
            platform_revenue.push((platform, rev))
          }
        }
      }
      i += 1
    }
    if !first_currency {
      out.write_char(',')
    }
    first_currency = false
    out.write_string("{\"currency\":")
    out.write_string(json_string(currency))
    out.write_string(",\"ad_spend\":")
    out.write_string(format_number(ad_spend))
    out.write_string(",\"attributed_revenue\":")
    out.write_string(format_number(attributed))
    out.write_string(",\"attributed_by_platform\":[")
    let mut first_platform = true
    for (platform, rev) in platform_revenue {
      if !first_platform {
        out.write_char(',')
      }
      first_platform = false
      out.write_string("{\"platform\":")
      out.write_string(json_string(platform))
      out.write_string(",\"revenue\":")
      out.write_string(format_number(rev))
      out.write_char('}')
    }
    out.write_string("],\"store_sales\":")
    out.write_string(if has_store { format_number(store_sales) } else { "null" })
    out.write_string(",\"mer\":")
    out.write_string(
      if has_store && ad_spend > 0.0 {
        format_number(store_sales / ad_spend)
      } else {
        "null"
      },
    )
    out.write_char('}')
  }
  out.write_string(
    "],\"note\":\"平台归因收入分平台展示、可能重复归因，不直接合计冒充总收入；MER=店铺实际销售额/总广告花费（同币种），无店铺数据时无法计算 MER\"}",
  )
  out.to_string()
}
