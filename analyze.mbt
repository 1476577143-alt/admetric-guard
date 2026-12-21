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
  analyze_canonical_json(normalize_csv(input))
}

///|
/// Analyse several exports at once (Meta + TikTok + Google files
/// dropped together). Files arrive joined by a separator line the
/// web page inserts; they are merged into one canonical table
/// first, then analysed as a whole.
pub fn analyze_csvs_json(joined : String) -> String {
  let parts = split_joined(joined)
  if parts.length() <= 1 {
    return analyze_csv_json(joined)
  }
  analyze_canonical_json(merge_csvs(parts))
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
fn analyze_canonical_json(canonical : String) -> String {
  let insights = insights_csv(canonical)
  let out = StringBuilder()
  out.write_string("{\"insights\":{\"data\":")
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
