///|
/// Report rendering: structured JSON for machines, one-line summary
/// plus per-issue lines for humans in a terminal.

///|
/// Render the report as JSON:
/// {"total_rows":N,"issue_count":M,"issues":[{...}, ...]}
pub fn report_to_json(report : Report) -> String {
  let out = StringBuilder()
  out.write_string("{\"total_rows\":")
  out.write_string(report.total_rows.to_string())
  out.write_string(",\"issue_count\":")
  out.write_string(report.issues.length().to_string())
  out.write_string(",\"issues\":[")
  let mut first = true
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
    out.write_string(",\"reported\":")
    out.write_string(json_string(issue.reported))
    out.write_string(",\"computed\":")
    out.write_string(json_string(issue.computed))
    out.write_string(",\"message\":")
    out.write_string(json_string(issue.message))
    out.write_char('}')
  }
  out.write_string("]}")
  out.to_string()
}

///|
/// Human-readable summary, one line per issue.
pub fn report_summary(report : Report) -> String {
  let out = StringBuilder()
  out.write_string(
    "checked " +
    report.total_rows.to_string() +
    " rows, " +
    report.issues.length().to_string() +
    " issue(s)",
  )
  for issue in report.issues {
    out.write_string(
      "\nrow " +
      issue.row.to_string() +
      " [" +
      issue.kind +
      "] " +
      issue.message,
    )
  }
  out.to_string()
}

///|
fn json_string(s : String) -> String {
  let out = StringBuilder()
  out.write_char('"')
  for c in s.to_array() {
    if c == '"' {
      out.write_string("\\\"")
    } else if c == '\\' {
      out.write_string("\\\\")
    } else if c == '\n' {
      out.write_string("\\n")
    } else if c == '\r' {
      out.write_string("\\r")
    } else if c == '\t' {
      out.write_string("\\t")
    } else if c.to_int() < 0x20 {
      out.write_string("\\u00")
      let hex = "0123456789abcdef".to_array()
      out.write_char(hex[c.to_int() / 16])
      out.write_char(hex[c.to_int() % 16])
    } else {
      out.write_char(c)
    }
  }
  out.write_char('"')
  out.to_string()
}
