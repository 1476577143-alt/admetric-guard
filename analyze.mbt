///|
/// One-call analysis for the web entry: quality-check issues plus
/// weekly / monthly / quarterly / yearly summaries, as one JSON
/// document. The browser page calls this through the MoonBit JS
/// backend, so the web version runs exactly the same core logic
/// as the library and the CLI demo — no second implementation.
///
/// Shape:
/// {
///   "validation": { ... report_to_json ... },
///   "summaries": {
///     "week":    { ... summary_to_json ..., "markdown": "..." },
///     "month":   { ... },
///     "quarter": { ... },
///     "year":    { ... }
///   }
/// }
pub fn analyze_csv_json(input : String) -> String {
  let out = StringBuilder()
  out.write_string("{\"validation\":")
  out.write_string(report_to_json(validate_csv(input)))
  out.write_string(",\"summaries\":{")
  let granularities = [Week, Month, Quarter, Year]
  let mut first = true
  for granularity in granularities {
    if !first {
      out.write_char(',')
    }
    first = false
    let summary = summarize_csv(input, granularity)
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
