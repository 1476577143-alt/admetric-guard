///|
/// Decision insights for media buyers: creative / ad-group ranking
/// with fatigue warnings, and burn alerts.
///
/// Platform numbers are taken as given; this layer answers the
/// questions a buyer actually acts on: which creative is winning,
/// which one is tiring out, which one is spending without return,
/// and where spend or click cost suddenly jumped. Rows that cannot
/// be aggregated yet (empty cells, repeats) are set aside by the
/// summary layer as 待整理行 and never reach these calculations.

///|
pub(all) struct RankEntry {
  group : String
  impressions : Double
  clicks : Double
  spend : Double
  revenue : Double
  conversions : Double
  has_revenue : Bool
  has_conversions : Bool
  rank_ctr : Int
  rank_cpc : Int
  rank_roas : Int
  ctr_early : Double?
  ctr_late : Double?
  flags : Array[String]
} derive(Debug)

///|
pub(all) struct Alert {
  kind : String
  group : String
  date : String
  message : String
} derive(Debug)

///|
pub(all) struct Insights {
  ranking : Array[RankEntry]
  alerts : Array[Alert]
} derive(Debug)

///|
/// One usable daily row, after platform normalisation.
struct DayRow {
  date : String
  ordinal : Int
  group : String
  impressions : Double
  clicks : Double
  spend : Double
  revenue : Double
  has_revenue : Bool
  conversions : Double
  has_conversions : Bool
}

///|
/// Ranking + alerts for one export (any recognised platform), or
/// for a merged multi-platform table from `merge_csvs`.
pub fn insights_csv(input : String) -> Insights {
  let rows = usable_rows(normalize_csv(input))
  { ranking: build_ranking(rows), alerts: build_alerts(rows) }
}

///|
fn usable_rows(canonical : String) -> Array[DayRow] {
  let parsed = parse_csv(canonical)
  let out : Array[DayRow] = []
  if parsed.length() == 0 {
    return out
  }
  let headers = parsed[0]
  let date_col = field_column(headers, "date")
  let group_col = field_column(headers, "campaign")
  let impressions_col = field_column(headers, "impressions")
  let clicks_col = field_column(headers, "clicks")
  let spend_col = field_column(headers, "spend")
  let revenue_col = field_column(headers, "revenue")
  let conversions_col = field_column(headers, "conversions")
  let mut r = 1
  while r < parsed.length() {
    let row = parsed[r]
    let date_text = cell(row, date_col)
    let group = cell(row, group_col)
    let impressions = usable_number(row, impressions_col)
    let clicks = usable_number(row, clicks_col)
    let spend = usable_number(row, spend_col)
    let revenue_text = cell(row, revenue_col)
    let conversions_text = cell(row, conversions_col)
    let revenue = if revenue_text == "" {
      Some(0.0)
    } else {
      usable_number(row, revenue_col)
    }
    let conversions = if conversions_text == "" {
      Some(0.0)
    } else {
      usable_number(row, conversions_col)
    }
    match (
      parse_date(date_text),
      impressions,
      clicks,
      spend,
      revenue,
      conversions,
    ) {
      (
        Some(ordinal),
        Some(imp),
        Some(clk),
        Some(sp),
        Some(rev),
        Some(conv),
      ) =>
        if group != "" && !(imp == 0.0 && clk > 0.0) {
          out.push({
            date: date_text,
            ordinal,
            group,
            impressions: imp,
            clicks: clk,
            spend: sp,
            revenue: rev,
            has_revenue: revenue_col >= 0 && revenue_text != "",
            conversions: conv,
            has_conversions: conversions_col >= 0 && conversions_text != "",
          })
        }
      _ => ()
    }
    r += 1
  }
  out
}

///|
fn group_names(rows : Array[DayRow]) -> Array[String] {
  let names : Array[String] = []
  for row in rows {
    if !names.contains(row.group) {
      names.push(row.group)
    }
  }
  names
}

///|
fn rows_of(rows : Array[DayRow], group : String) -> Array[DayRow] {
  let mine = rows.filter(fn(r) { r.group == group })
  // Insertion sort by date; exports are small.
  let mut i = 1
  while i < mine.length() {
    let mut j = i
    while j > 0 && mine[j].ordinal < mine[j - 1].ordinal {
      let tmp = mine[j]
      mine[j] = mine[j - 1]
      mine[j - 1] = tmp
      j -= 1
    }
    i += 1
  }
  mine
}

///|
fn build_ranking(rows : Array[DayRow]) -> Array[RankEntry] {
  let entries : Array[RankEntry] = []
  for name in group_names(rows) {
    let mine = rows_of(rows, name)
    let mut impressions = 0.0
    let mut clicks = 0.0
    let mut spend = 0.0
    let mut revenue = 0.0
    let mut conversions = 0.0
    let mut has_revenue = false
    let mut has_conversions = false
    for row in mine {
      impressions += row.impressions
      clicks += row.clicks
      spend += row.spend
      revenue += row.revenue
      conversions += row.conversions
      has_revenue = has_revenue || row.has_revenue
      has_conversions = has_conversions || row.has_conversions
    }
    // Fatigue: click rate of the second half of the date range
    // versus the first half, each side needing enough impressions
    // for the comparison to mean anything.
    let (ctr_early, ctr_late) = ctr_halves(mine)
    let flags : Array[String] = []
    // Small samples get no verdict: with too few impressions or
    // clicks, any rate is noise. Say so instead of concluding.
    let data_insufficient = impressions < 1000.0 || clicks < 20.0
    if data_insufficient {
      flags.push(
        "数据不足：展示 " +
        format_number(impressions) +
        "、点击 " +
        format_number(clicks) +
        "，样本太小，暂不下结论",
      )
    }
    match (ctr_early, ctr_late) {
      (Some(early), Some(late)) =>
        if !data_insufficient && early > 0.0 && late <= early * 0.7 {
          flags.push(
            "衰退预警：点击率从 " +
            percent_text(Some(early)) +
            " 掉到 " +
            percent_text(Some(late)) +
            "，素材可能疲劳，考虑换新或降预算",
          )
        }
      _ => ()
    }
    if !data_insufficient && spend > 0.0 && has_revenue && revenue == 0.0 {
      flags.push("花钱无收入：已花费 " + format_fixed(spend, 2) + "，收入为 0")
    }
    if !data_insufficient && spend > 0.0 && has_conversions &&
      conversions == 0.0 {
      flags.push(
        "花钱无加购/转化：已花费 " + format_fixed(spend, 2) + "，加购/转化 为 0",
      )
    }
    entries.push({
      group: name,
      impressions,
      clicks,
      spend,
      revenue,
      conversions,
      has_revenue,
      has_conversions,
      rank_ctr: 0,
      rank_cpc: 0,
      rank_roas: 0,
      ctr_early,
      ctr_late,
      flags,
    })
  }
  // Per-metric ranks: CTR and ROAS high-to-low, CPC low-to-high.
  // Entries without the metric (zero denominator) rank last.
  let ranked = entries.map(fn(entry) {
    {
      ..entry,
      rank_ctr: rank_of(entries, entry, fn(m) { m.ctr }, true),
      rank_cpc: rank_of(entries, entry, fn(m) { m.cpc }, false),
      rank_roas: rank_of(entries, entry, fn(m) { m.roas }, true),
    }
  })
  // Overall order: ROAS first (money back), then CTR, then spend.
  let mut i = 1
  while i < ranked.length() {
    let mut j = i
    while j > 0 && entry_before(ranked[j], ranked[j - 1]) {
      let tmp = ranked[j]
      ranked[j] = ranked[j - 1]
      ranked[j - 1] = tmp
      j -= 1
    }
    i += 1
  }
  ranked
}

///|
fn entry_metrics(entry : RankEntry) -> Metrics {
  compute_metrics(entry.impressions, entry.clicks, entry.spend, entry.revenue)
}

///|
fn rank_of(
  entries : Array[RankEntry],
  entry : RankEntry,
  pick : (Metrics) -> Double?,
  higher_better : Bool,
) -> Int {
  let mine = pick(entry_metrics(entry))
  let mut rank = 1
  for other in entries {
    if other.group != entry.group {
      match (mine, pick(entry_metrics(other))) {
        (Some(a), Some(b)) =>
          if (higher_better && b > a) || (!higher_better && b < a) {
            rank += 1
          }
        (None, Some(_)) => rank += 1
        _ => ()
      }
    }
  }
  rank
}

///|
fn entry_before(a : RankEntry, b : RankEntry) -> Bool {
  let ma = entry_metrics(a)
  let mb = entry_metrics(b)
  match (ma.roas, mb.roas) {
    (Some(x), Some(y)) => if x != y { return x > y }
    (Some(_), None) => return true
    (None, Some(_)) => return false
    _ => ()
  }
  match (ma.ctr, mb.ctr) {
    (Some(x), Some(y)) => if x != y { return x > y }
    (Some(_), None) => return true
    (None, Some(_)) => return false
    _ => ()
  }
  a.spend > b.spend
}

///|
/// CTR of the first and second half of a group's date range.
/// Both halves need at least 500 impressions, otherwise the
/// comparison is noise and (None, None) comes back.
fn ctr_halves(mine : Array[DayRow]) -> (Double?, Double?) {
  if mine.length() < 2 {
    return (None, None)
  }
  let first_day = mine[0].ordinal
  let last_day = mine[mine.length() - 1].ordinal
  if last_day == first_day {
    return (None, None)
  }
  let midpoint = (first_day + last_day) / 2
  let mut early_imp = 0.0
  let mut early_clk = 0.0
  let mut late_imp = 0.0
  let mut late_clk = 0.0
  for row in mine {
    if row.ordinal <= midpoint {
      early_imp += row.impressions
      early_clk += row.clicks
    } else {
      late_imp += row.impressions
      late_clk += row.clicks
    }
  }
  if early_imp < 500.0 || late_imp < 500.0 {
    return (None, None)
  }
  (Some(early_clk / early_imp), Some(late_clk / late_imp))
}

///|
/// Burn alerts, per group per day. Every threshold is relative,
/// never an absolute fixed amount: a day is compared with the
/// group's own previous reported day and with the account's own
/// average day, so the same rules work for a 50/day account and a
/// 5000/day account. Every alert carries its numbers.
/// - spend at least doubled vs own previous day and at least the
///   account average daily spend -> 花费翻倍
/// - click cost up at least 50% vs own previous day and above the
///   account average click cost (enough clicks both days, else the
///   sample is too small to judge) -> 点击成本暴涨
/// - a day spending at least half the account average day with no
///   revenue / no conversions -> 只花钱不出单
fn build_alerts(rows : Array[DayRow]) -> Array[Alert] {
  let alerts : Array[Alert] = []
  // Account baselines from this very export.
  let mut account_spend = 0.0
  let mut account_clicks = 0.0
  let mut group_days = 0
  for name in group_names(rows) {
    for day in daily_totals(rows_of(rows, name)) {
      account_spend += day.spend
      account_clicks += day.clicks
      group_days += 1
    }
  }
  let avg_daily_spend = if group_days > 0 {
    account_spend / group_days.to_double()
  } else {
    0.0
  }
  let avg_cpc = if account_clicks > 0.0 {
    account_spend / account_clicks
  } else {
    0.0
  }
  for name in group_names(rows) {
    let mine = daily_totals(rows_of(rows, name))
    let no_return_days : Array[DayRow] = []
    let mut i = 0
    while i < mine.length() {
      let today = mine[i]
      // No-return days are collected and reported once per
      // consecutive run below, not once per day.
      if today.spend >= avg_daily_spend * 0.5 && today.spend > 0.0 &&
        ((today.has_revenue && today.revenue == 0.0) ||
        (today.has_conversions && today.conversions == 0.0)) {
        no_return_days.push(today)
      }
      if i > 0 {
        let prev = mine[i - 1]
        if prev.spend > 0.0 && today.spend >= prev.spend * 2.0 &&
          today.spend >= avg_daily_spend {
          alerts.push({
            kind: "spend_spike",
            group: name,
            date: today.date,
            message: "花费翻倍：" +
            name +
            " " +
            today.date +
            " 花费 " +
            format_fixed(today.spend, 2) +
            "，是前一天 " +
            format_fixed(prev.spend, 2) +
            " 的 " +
            format_fixed(today.spend / prev.spend, 1) +
            " 倍（账户平均每天每组花费 " +
            format_fixed(avg_daily_spend, 2) +
            "），确认是不是预算或出价被改动",
          })
        }
        if prev.clicks >= 10.0 && today.clicks >= 10.0 {
          let prev_cpc = prev.spend / prev.clicks
          let today_cpc = today.spend / today.clicks
          if prev_cpc > 0.0 && today_cpc >= prev_cpc * 1.5 &&
            today_cpc > avg_cpc {
            alerts.push({
              kind: "cpc_spike",
              group: name,
              date: today.date,
              message: "点击成本暴涨：" +
              name +
              " " +
              today.date +
              " 每次点击 " +
              format_fixed(today_cpc, 2) +
              "，比前一天 " +
              format_fixed(prev_cpc, 2) +
              " 涨了 " +
              format_fixed((today_cpc / prev_cpc - 1.0) * 100.0, 0) +
              "%（账户平均每次点击 " +
              format_fixed(avg_cpc, 2) +
              "）",
            })
          }
        }
      }
      i += 1
    }
    // One alert per consecutive no-return run, with the run's
    // dates and total spend as the evidence.
    let mut run_start = 0
    while run_start < no_return_days.length() {
      let mut run_end = run_start
      let mut run_spend = no_return_days[run_start].spend
      while run_end + 1 < no_return_days.length() &&
        no_return_days[run_end + 1].ordinal ==
        no_return_days[run_end].ordinal + 1 {
        run_end += 1
        run_spend += no_return_days[run_end].spend
      }
      let first = no_return_days[run_start]
      let last = no_return_days[run_end]
      let span = if run_end == run_start {
        first.date
      } else {
        first.date +
        " 至 " +
        last.date +
        " 连续 " +
        (run_end - run_start + 1).to_string() +
        " 天"
      }
      alerts.push({
        kind: "spend_no_return",
        group: name,
        date: first.date,
        message: "只花钱不出单：" +
        name +
        " " +
        span +
        " 共花费 " +
        format_fixed(run_spend, 2) +
        "（账户平均每天每组花费 " +
        format_fixed(avg_daily_spend, 2) +
        "），收入和加购/转化都是 0，建议检查落地页或暂停",
      })
      run_start = run_end + 1
    }
  }
  alerts
}

///|
/// Collapse same-group same-day rows into one daily total.
fn daily_totals(mine : Array[DayRow]) -> Array[DayRow] {
  let out : Array[DayRow] = []
  for row in mine {
    let mut merged = false
    let mut i = 0
    while i < out.length() && !merged {
      if out[i].ordinal == row.ordinal {
        let d = out[i]
        out[i] = {
          ..d,
          impressions: d.impressions + row.impressions,
          clicks: d.clicks + row.clicks,
          spend: d.spend + row.spend,
          revenue: d.revenue + row.revenue,
          has_revenue: d.has_revenue || row.has_revenue,
          conversions: d.conversions + row.conversions,
          has_conversions: d.has_conversions || row.has_conversions,
        }
        merged = true
      }
      i += 1
    }
    if !merged {
      out.push(row)
    }
  }
  out
}

///|
/// Alerts as a paste-ready list, most actionable first (the order
/// they were detected, grouped by ad group).
pub fn alerts_to_markdown(insights : Insights) -> String {
  if insights.alerts.length() == 0 {
    return "烧钱报警：暂无报警，花费和点击成本都在正常范围。"
  }
  let out = StringBuilder()
  out.write_string("烧钱报警 " + insights.alerts.length().to_string() + " 条：")
  for alert in insights.alerts {
    out.write_string("\n- ⚠️ " + alert.message)
  }
  out.to_string()
}

///|
/// Ranking table with per-metric ranks and red flags, paste-ready.
pub fn ranking_to_markdown(insights : Insights) -> String {
  let out = StringBuilder()
  out.write_string(
    "| 名次 | 广告组/素材 | 展示 | 点击 | 花费 | 收入 | 点击率 | 每次点击成本 | 收入回报 | 提醒 |\n",
  )
  out.write_string(
    "| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |\n",
  )
  let mut i = 0
  while i < insights.ranking.length() {
    let entry = insights.ranking[i]
    let metrics = entry_metrics(entry)
    out.write_string(
      "| " +
      (i + 1).to_string() +
      " | " +
      escape_pipe(entry.group) +
      " | " +
      format_number(entry.impressions) +
      " | " +
      format_number(entry.clicks) +
      " | " +
      format_fixed(entry.spend, 2) +
      " | " +
      format_fixed(entry.revenue, 2) +
      " | " +
      percent_text(metrics.ctr) +
      "（第" +
      entry.rank_ctr.to_string() +
      "） | " +
      fixed_text(metrics.cpc) +
      "（第" +
      entry.rank_cpc.to_string() +
      "） | " +
      fixed_text(metrics.roas) +
      "（第" +
      entry.rank_roas.to_string() +
      "） | " +
      (if entry.flags.length() == 0 {
        "—"
      } else {
        "🔴 " + join_text(entry.flags, "；")
      }) +
      " |\n",
    )
    i += 1
  }
  out.to_string()
}

///|
fn join_text(parts : Array[String], sep : String) -> String {
  let out = StringBuilder()
  let mut first = true
  for part in parts {
    if !first {
      out.write_string(sep)
    }
    first = false
    out.write_string(part)
  }
  out.to_string()
}

///|
/// Structured JSON for the web page: alerts first, then ranking.
pub fn insights_to_json(insights : Insights) -> String {
  let out = StringBuilder()
  out.write_string("{\"alerts\":[")
  let mut first = true
  for alert in insights.alerts {
    if !first {
      out.write_char(',')
    }
    first = false
    out.write_string("{\"kind\":")
    out.write_string(json_string(alert.kind))
    out.write_string(",\"group\":")
    out.write_string(json_string(alert.group))
    out.write_string(",\"date\":")
    out.write_string(json_string(alert.date))
    out.write_string(",\"message\":")
    out.write_string(json_string(alert.message))
    out.write_char('}')
  }
  out.write_string("],\"ranking\":[")
  first = true
  for entry in insights.ranking {
    if !first {
      out.write_char(',')
    }
    first = false
    let metrics = entry_metrics(entry)
    out.write_string("{\"group\":")
    out.write_string(json_string(entry.group))
    out.write_string(",\"impressions\":")
    out.write_string(format_number(entry.impressions))
    out.write_string(",\"clicks\":")
    out.write_string(format_number(entry.clicks))
    out.write_string(",\"spend\":")
    out.write_string(format_number(entry.spend))
    out.write_string(",\"revenue\":")
    out.write_string(format_number(entry.revenue))
    out.write_string(",\"conversions\":")
    out.write_string(format_number(entry.conversions))
    out.write_string(",\"ctr\":")
    out.write_string(json_metric(metrics.ctr))
    out.write_string(",\"cpc\":")
    out.write_string(json_metric(metrics.cpc))
    out.write_string(",\"roas\":")
    out.write_string(json_metric(metrics.roas))
    out.write_string(",\"rank_ctr\":")
    out.write_string(entry.rank_ctr.to_string())
    out.write_string(",\"rank_cpc\":")
    out.write_string(entry.rank_cpc.to_string())
    out.write_string(",\"rank_roas\":")
    out.write_string(entry.rank_roas.to_string())
    out.write_string(",\"ctr_early\":")
    out.write_string(json_metric(entry.ctr_early))
    out.write_string(",\"ctr_late\":")
    out.write_string(json_metric(entry.ctr_late))
    out.write_string(",\"flags\":[")
    let mut first_flag = true
    for flag in entry.flags {
      if !first_flag {
        out.write_char(',')
      }
      first_flag = false
      out.write_string(json_string(flag))
    }
    out.write_string("]}")
  }
  out.write_string("]}")
  out.to_string()
}
