///|
test "compute_metrics: standard row" {
  let m = compute_metrics(10000.0, 250.0, 90.0, 360.0)
  assert_eq(m.ctr, Some(0.025))
  assert_eq(m.cpc, Some(0.36))
  assert_eq(m.cpm, Some(9.0))
  assert_eq(m.roas, Some(4.0))
}

///|
test "compute_metrics: zero denominators are None, not zero" {
  let m = compute_metrics(0.0, 0.0, 0.0, 0.0)
  assert_eq(m.ctr, None)
  assert_eq(m.cpc, None)
  assert_eq(m.cpm, None)
  assert_eq(m.roas, None)
}

///|
test "within_tolerance: 1% relative band" {
  assert_eq(within_tolerance(0.0252, 0.025, 0.01), true)
  assert_eq(within_tolerance(0.03, 0.025, 0.01), false)
  assert_eq(within_tolerance(0.0, 0.0, 0.01), true)
  assert_eq(within_tolerance(0.1, 0.0, 0.01), false)
}

///|
test "parse_number: platform export formats" {
  assert_eq(parse_number("1,234"), Some(1234.0))
  assert_eq(parse_number(" 0.90 "), Some(0.9))
  assert_eq(parse_number("2.5%"), Some(0.025))
  assert_eq(parse_number("-3"), Some(-3.0))
  assert_eq(parse_number("1.2e3"), Some(1200.0))
  assert_eq(parse_number(""), None)
  assert_eq(parse_number("abc"), None)
  assert_eq(parse_number("12a"), None)
}
