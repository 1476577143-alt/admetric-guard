///|
test "parse_csv: plain rows" {
  let rows = parse_csv("date,impressions,clicks\n2026-12-01,1000,25\n")
  assert_eq(rows.length(), 2)
  assert_eq(rows[0][1], "impressions")
  assert_eq(rows[1][2], "25")
}

///|
test "parse_csv: quoted comma, escaped quote and embedded newline" {
  let rows = parse_csv(
    "campaign,note\n\"Winter, Sale\",\"say \"\"hi\"\"\nnow\"\n",
  )
  assert_eq(rows.length(), 2)
  assert_eq(rows[1][0], "Winter, Sale")
  assert_eq(rows[1][1], "say \"hi\"\nnow")
}

///|
test "parse_csv: BOM, blank lines and CRLF" {
  let bom = "\u{feff}"
  let rows = parse_csv(bom + "a,b\r\n\r\n1,2\r\n3,4")
  assert_eq(rows.length(), 3)
  assert_eq(rows[0][0], "a")
  assert_eq(rows[2][1], "4")
}

///|
test "parse_csv: empty fields and trailing comma" {
  let rows = parse_csv("a,,c,\n,,\n")
  assert_eq(rows.length(), 2)
  assert_eq(rows[0].length(), 4)
  assert_eq(rows[0][1], "")
  assert_eq(rows[1].length(), 3)
}

///|
test "trim_field" {
  assert_eq(trim_field("  123 \t"), "123")
  assert_eq(trim_field(""), "")
}
