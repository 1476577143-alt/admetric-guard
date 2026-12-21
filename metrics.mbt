///|
/// Metric recomputation: CTR / CPC / CPM / ROAS from raw counts, plus a
/// tolerant number parser for the formats ad platforms actually export
/// ("1,234", "2.5%", " 0.90 ", scientific notation).

///|
/// Recomputed metrics. A field is `None` when its denominator is zero,
/// because the metric is then undefined rather than zero.
pub(all) struct Metrics {
  ctr : Double?
  cpc : Double?
  cpm : Double?
  roas : Double?
} derive(Eq, Debug)

///|
/// CTR = clicks / impressions, CPC = spend / clicks,
/// CPM = spend / impressions * 1000, ROAS = revenue / spend.
pub fn compute_metrics(
  impressions : Double,
  clicks : Double,
  spend : Double,
  revenue : Double,
) -> Metrics {
  {
    ctr: if impressions > 0.0 { Some(clicks / impressions) } else { None },
    cpc: if clicks > 0.0 { Some(spend / clicks) } else { None },
    cpm: if impressions > 0.0 {
      Some(spend / impressions * 1000.0)
    } else {
      None
    },
    roas: if spend > 0.0 { Some(revenue / spend) } else { None },
  }
}

///|
/// Relative-tolerance comparison. `tolerance` is a fraction (0.01 = 1%).
/// When the recomputed value is exactly zero, only an exact zero matches.
pub fn within_tolerance(
  reported : Double,
  computed : Double,
  tolerance : Double,
) -> Bool {
  if computed == 0.0 {
    reported == 0.0
  } else {
    let diff = reported - computed
    let abs_diff = if diff < 0.0 { -diff } else { diff }
    let abs_computed = if computed < 0.0 { -computed } else { computed }
    abs_diff / abs_computed <= tolerance
  }
}

///|
/// Parse a number as exported by ad platforms. Accepts surrounding
/// spaces, a leading sign, thousands separators, a trailing `%`
/// (divided by 100) and scientific notation. Returns `None` for
/// anything else, including empty strings.
pub fn parse_number(raw : String) -> Double? {
  // Currency markers ride along in many exports ("¥1,234", "$90",
  // "90 USD", "90元"); they carry no numeric meaning here — the
  // currency itself is tracked separately per platform/file.
  let cleaned = trim_field(raw)
    .replace(old="¥", new="")
    .replace(old="￥", new="")
    .replace(old="$", new="")
    .replace(old="€", new="")
    .replace(old="£", new="")
    .replace(old="USD", new="")
    .replace(old="CNY", new="")
    .replace(old="RMB", new="")
    .replace(old="元", new="")
  let chars = trim_field(cleaned).to_array()
  let mut end = chars.length()
  let mut percent = false
  if end > 0 && chars[end - 1] == '%' {
    percent = true
    end -= 1
  }
  let mut i = 0
  let mut sign = 1.0
  if i < end && (chars[i] == '-' || chars[i] == '+') {
    if chars[i] == '-' {
      sign = -1.0
    }
    i += 1
  }
  let mut value = 0.0
  let mut digits = 0
  while i < end && is_digit_or_comma(chars[i]) {
    if chars[i] != ',' {
      value = value * 10.0 + (chars[i].to_int() - '0'.to_int()).to_double()
      digits += 1
    }
    i += 1
  }
  if i < end && chars[i] == '.' {
    i += 1
    let mut scale = 0.1
    while i < end && is_digit(chars[i]) {
      value += (chars[i].to_int() - '0'.to_int()).to_double() * scale
      scale /= 10.0
      digits += 1
      i += 1
    }
  }
  if digits == 0 {
    return None
  }
  if i < end && (chars[i] == 'e' || chars[i] == 'E') {
    i += 1
    let mut exp_sign = 1
    if i < end && (chars[i] == '-' || chars[i] == '+') {
      if chars[i] == '-' {
        exp_sign = -1
      }
      i += 1
    }
    let mut exp = 0
    let mut exp_digits = 0
    while i < end && is_digit(chars[i]) {
      exp = exp * 10 + (chars[i].to_int() - '0'.to_int())
      exp_digits += 1
      i += 1
    }
    if exp_digits == 0 {
      return None
    }
    let mut factor = 1.0
    let mut k = 0
    while k < exp {
      factor *= 10.0
      k += 1
    }
    value = if exp_sign > 0 { value * factor } else { value / factor }
  }
  if i != end {
    return None
  }
  let result = sign * value
  Some(if percent { result / 100.0 } else { result })
}

///|
fn is_digit(c : Char) -> Bool {
  c >= '0' && c <= '9'
}

///|
fn is_digit_or_comma(c : Char) -> Bool {
  is_digit(c) || c == ','
}
