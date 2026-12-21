///|
/// CSV parsing for advertising platform exports.
///
/// A hand-written state machine (no external dependencies) that handles
/// the quirks real ad-platform exports have:
/// - quoted fields containing commas, newlines and escaped quotes ("")
/// - a UTF-8 BOM at the start of the file
/// - blank lines (skipped)
/// - CRLF and LF line endings

///|
/// Parse CSV text into rows of fields. The first row is returned as-is;
/// interpreting it as a header is the caller's job.
pub fn parse_csv(input : String) -> Array[Array[String]] {
  let chars = input.to_array()
  let rows : Array[Array[String]] = []
  let mut row : Array[String] = []
  let field = StringBuilder()
  let mut in_quotes = false
  let mut field_started = false
  let mut row_has_content = false
  let mut i = 0
  // Skip a UTF-8 BOM if present.
  if chars.length() > 0 && chars[0].to_int() == 0xFEFF {
    i = 1
  }
  while i < chars.length() {
    let c = chars[i]
    if in_quotes {
      if c == '"' {
        if i + 1 < chars.length() && chars[i + 1] == '"' {
          field.write_char('"')
          i += 2
        } else {
          in_quotes = false
          i += 1
        }
      } else {
        field.write_char(c)
        i += 1
      }
    } else if c == '"' && !field_started {
      in_quotes = true
      field_started = true
      row_has_content = true
      i += 1
    } else if c == ',' {
      row.push(field.to_string())
      field.reset()
      field_started = false
      row_has_content = true
      i += 1
    } else if c == '\n' || c == '\r' {
      // Treat CRLF as a single line ending.
      if c == '\r' && i + 1 < chars.length() && chars[i + 1] == '\n' {
        i += 1
      }
      i += 1
      if row_has_content || row.length() > 0 {
        row.push(field.to_string())
        rows.push(row)
      }
      row = []
      field.reset()
      field_started = false
      row_has_content = false
    } else {
      field.write_char(c)
      field_started = true
      row_has_content = true
      i += 1
    }
  }
  // Flush a trailing row that has no final newline.
  if row_has_content || row.length() > 0 {
    row.push(field.to_string())
    rows.push(row)
  }
  rows
}

///|
/// Trim ASCII spaces and tabs around a field value. Ad platforms love
/// padding numbers with spaces; headers too.
pub fn trim_field(s : String) -> String {
  let chars = s.to_array()
  let mut start = 0
  let mut end = chars.length()
  while start < end && (chars[start] == ' ' || chars[start] == '\t') {
    start += 1
  }
  while end > start && (chars[end - 1] == ' ' || chars[end - 1] == '\t') {
    end -= 1
  }
  let out = StringBuilder()
  let mut i = start
  while i < end {
    out.write_char(chars[i])
    i += 1
  }
  out.to_string()
}
