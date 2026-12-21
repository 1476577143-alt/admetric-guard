///|
/// Anomaly rules over a parsed advertising report.
///
/// The validator only reports; it never rewrites the user's numbers.
/// Every rule produces an `Issue` with the 1-based CSV row number
/// (header is row 1), so the operator can jump straight to the cell.

///|
pub(all) struct Issue {
  row : Int
  kind : String
  field : String
  reported : String
  computed : String
  message : String
} derive(Eq, Debug)

///|
pub(all) struct Report {
  total_rows : Int
  issues : Array[Issue]
} derive(Debug)

///|
/// Validate CSV text. `tolerance` is the relative band for metric
/// comparison (default 1%). Expected columns (aliases in brackets):
/// date [day, 日期], impressions [impr, 展示, 展示量],
/// clicks [点击, 点击量], spend [cost, 花费, 消耗],
/// revenue [收入, 转化价值] (optional), and optionally
/// reported ctr/cpc/cpm/roas.
pub fn validate_csv(input : String, tolerance~ : Double = 0.01) -> Report {
  let rows = parse_csv(input)
  let issues : Array[Issue] = []
  if rows.length() == 0 {
    issues.push({
      row: 1,
      kind: "empty_file",
      field: "",
      reported: "",
      computed: "",
      message: "CSV has no rows",
    })
    return { total_rows: 0, issues }
  }
  let headers = rows[0]
  let date_col = field_column(headers, "date")
  let impressions_col = field_column(headers, "impressions")
  let clicks_col = field_column(headers, "clicks")
  let spend_col = field_column(headers, "spend")
  let revenue_col = field_column(headers, "revenue")
  let required = [
    ("date", date_col),
    ("impressions", impressions_col),
    ("clicks", clicks_col),
    ("spend", spend_col),
  ]
  for (name, col) in required {
    if col < 0 {
      issues.push({
        row: 1,
        kind: "missing_column",
        field: name,
        reported: "",
        computed: "",
        message: "required column '" + name + "' not found in header",
      })
    }
  }
  let seen_dates : Array[String] = []
  let mut previous_day : Int? = None
  let mut r = 1
  while r < rows.length() {
    let row = rows[r]
    let row_no = r + 1
    // Date checks: presence, format, duplicates, gaps.
    if date_col >= 0 {
      let date_text = cell(row, date_col)
      if date_text == "" {
        issues.push(missing_value(row_no, "date"))
      } else {
        if seen_dates.contains(date_text) {
          issues.push({
            row: row_no,
            kind: "duplicate_date",
            field: "date",
            reported: date_text,
            computed: "",
            message: "date " + date_text + " appears more than once",
          })
        } else {
          seen_dates.push(date_text)
        }
        match parse_date(date_text) {
          Some(day) => {
            match previous_day {
              Some(prev) =>
                if day - prev > 1 {
                  issues.push({
                    row: row_no,
                    kind: "date_gap",
                    field: "date",
                    reported: date_text,
                    computed: "",
                    message: "gap of " +
                    (day - prev).to_string() +
                    " days since previous row",
                  })
                }
              None => ()
            }
            previous_day = Some(day)
          }
          None =>
            issues.push({
              row: row_no,
              kind: "invalid_date",
              field: "date",
              reported: date_text,
              computed: "",
              message: "date is not in YYYY-MM-DD format",
            })
        }
      }
    }
    // Numeric checks.
    let impressions = numeric_cell(
      row, impressions_col, "impressions", row_no, issues,
    )
    let clicks = numeric_cell(row, clicks_col, "clicks", row_no, issues)
    let spend = numeric_cell(row, spend_col, "spend", row_no, issues)
    // Revenue is optional: an absent column or empty cell means
    // "not tracked", not a data error.
    let revenue = if revenue_col >= 0 && cell(row, revenue_col) != "" {
      numeric_cell(row, revenue_col, "revenue", row_no, issues)
    } else {
      Some(0.0)
    }
    match (impressions, clicks) {
      (Some(imp), Some(clk)) =>
        if imp == 0.0 && clk > 0.0 {
          issues.push({
            row: row_no,
            kind: "clicks_without_impressions",
            field: "clicks",
            reported: cell(row, clicks_col),
            computed: "",
            message: "clicks reported with zero impressions",
          })
        }
      _ => ()
    }
    // Metric recomputation vs reported values.
    match (impressions, clicks, spend, revenue) {
      (Some(imp), Some(clk), Some(sp), Some(rev)) => {
        let metrics = compute_metrics(imp, clk, sp, rev)
        check_metric(
          row, headers, "ctr", metrics.ctr, tolerance, row_no, issues,
        )
        check_metric(
          row, headers, "cpc", metrics.cpc, tolerance, row_no, issues,
        )
        check_metric(
          row, headers, "cpm", metrics.cpm, tolerance, row_no, issues,
        )
        if revenue_col >= 0 {
          check_metric(
            row, headers, "roas", metrics.roas, tolerance, row_no, issues,
          )
        }
      }
      _ => ()
    }
    r += 1
  }
  { total_rows: rows.length() - 1, issues }
}

///|
fn missing_value(row_no : Int, field : String) -> Issue {
  {
    row: row_no,
    kind: "missing_value",
    field,
    reported: "",
    computed: "",
    message: "required field '" + field + "' is empty",
  }
}

///|
/// Read a numeric cell, recording missing / invalid / negative issues.
/// Returns `None` when the value cannot be used for recomputation.
fn numeric_cell(
  row : Array[String],
  col : Int,
  field : String,
  row_no : Int,
  issues : Array[Issue],
) -> Double? {
  if col < 0 {
    return None
  }
  let text = cell(row, col)
  if text == "" {
    issues.push(missing_value(row_no, field))
    return None
  }
  match parse_number(text) {
    Some(value) => {
      if value < 0.0 {
        issues.push({
          row: row_no,
          kind: "negative_value",
          field,
          reported: text,
          computed: "",
          message: field + " must not be negative",
        })
      }
      Some(value)
    }
    None => {
      issues.push({
        row: row_no,
        kind: "invalid_number",
        field,
        reported: text,
        computed: "",
        message: field + " is not a number",
      })
      None
    }
  }
}

///|
fn check_metric(
  row : Array[String],
  headers : Array[String],
  name : String,
  computed : Double?,
  tolerance : Double,
  row_no : Int,
  issues : Array[Issue],
) -> Unit {
  let col = column_index(headers.map(fn(h) { lower(trim_field(h)) }), [name])
  if col < 0 {
    return
  }
  let text = cell(row, col)
  if text == "" {
    return
  }
  match (parse_number(text), computed) {
    (Some(reported), Some(expected)) =>
      if !within_tolerance(reported, expected, tolerance) {
        issues.push({
          row: row_no,
          kind: "metric_mismatch",
          field: name,
          reported: text,
          computed: format_number(expected),
          message: name +
          " reported " +
          text +
          " but recomputed " +
          format_number(expected),
        })
      }
    (Some(_), None) =>
      issues.push({
        row: row_no,
        kind: "metric_mismatch",
        field: name,
        reported: text,
        computed: "",
        message: name + " reported but denominator is zero",
      })
    _ => ()
  }
}

///|
fn cell(row : Array[String], col : Int) -> String {
  if col >= 0 && col < row.length() {
    trim_field(row[col])
  } else {
    ""
  }
}

///|
fn column_index(headers : Array[String], names : Array[String]) -> Int {
  let mut i = 0
  while i < headers.length() {
    if names.contains(headers[i]) {
      return i
    }
    i += 1
  }
  -1
}

///|
fn lower(s : String) -> String {
  let out = StringBuilder()
  for c in s.to_array() {
    if c >= 'A' && c <= 'Z' {
      out.write_char("abcdefghijklmnopqrstuvwxyz".to_array()[c.to_int() - 'A'.to_int()])
    } else {
      out.write_char(c)
    }
  }
  out.to_string()
}

///|
/// Parse YYYY-MM-DD into a day ordinal (days since civil epoch),
/// or `None` when the format or ranges are wrong.
fn parse_date(s : String) -> Int? {
  let parts = split_char(s, '-')
  if parts.length() != 3 {
    return None
  }
  match (parse_uint(parts[0]), parse_uint(parts[1]), parse_uint(parts[2])) {
    (Some(year), Some(month), Some(day)) => {
      if month < 1 || month > 12 || day < 1 || day > 31 {
        return None
      }
      // Howard Hinnant's days_from_civil.
      let y = if month <= 2 { year - 1 } else { year }
      let era = (if y >= 0 { y } else { y - 399 }) / 400
      let yoe = y - era * 400
      let mp = if month > 2 { month - 3 } else { month + 9 }
      let doy = (153 * mp + 2) / 5 + day - 1
      let doe = yoe * 365 + yoe / 4 - yoe / 100 + doy
      Some(era * 146097 + doe)
    }
    _ => None
  }
}

///|
fn parse_uint(s : String) -> Int? {
  let chars = s.to_array()
  if chars.length() == 0 {
    return None
  }
  let mut value = 0
  for c in chars {
    if c < '0' || c > '9' {
      return None
    }
    value = value * 10 + (c.to_int() - '0'.to_int())
  }
  Some(value)
}

///|
fn split_char(s : String, sep : Char) -> Array[String] {
  let parts : Array[String] = []
  let current = StringBuilder()
  for c in s.to_array() {
    if c == sep {
      parts.push(current.to_string())
      current.reset()
    } else {
      current.write_char(c)
    }
  }
  parts.push(current.to_string())
  parts
}

///|
/// Format with up to 6 decimal places, trailing zeros trimmed.
pub fn format_number(x : Double) -> String {
  let sign = if x < 0.0 { "-" } else { "" }
  let abs_x = if x < 0.0 { -x } else { x }
  let scaled = (abs_x * 1000000.0 + 0.5).to_int64()
  let int_part = scaled / 1000000L
  let mut frac = (scaled % 1000000L).to_int()
  if frac == 0 {
    return sign + int_part.to_string()
  }
  let digits : Array[Char] = []
  let mut divisor = 100000
  while divisor >= 1 {
    digits.push("0123456789".to_array()[frac / divisor])
    frac = frac % divisor
    divisor = divisor / 10
  }
  let mut last = digits.length() - 1
  while last > 0 && digits[last] == '0' {
    last -= 1
  }
  let out = StringBuilder()
  out.write_string(sign)
  out.write_string(int_part.to_string())
  out.write_char('.')
  let mut i = 0
  while i <= last {
    out.write_char(digits[i])
    i += 1
  }
  out.to_string()
}
