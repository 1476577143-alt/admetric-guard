// AdMetric Guard core, compiled from MoonBit (cmd/web) with: moon build --target js --release cmd/web
// Do not edit by hand; regenerate with web/build.sh. Registers globalThis.__admetricAnalyze(csvText) -> JSON string.
function _M0TP2161476577143_2dalt16admetric_2dguard15PlatformProfile(param0, param1, param2, param3, param4) {
  this.name = param0;
  this.category = param1;
  this.currency = param2;
  this.focus = param3;
  this.primary_metric = param4;
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP2161476577143_2dalt16admetric_2dguard5Issue(param0, param1, param2, param3, param4, param5) {
  this.row = param0;
  this.kind = param1;
  this.field = param2;
  this.reported = param3;
  this.computed = param4;
  this.message = param5;
}
function _M0DTPC16option6OptionGdE4None() {}
_M0DTPC16option6OptionGdE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGdE4None__ = new _M0DTPC16option6OptionGdE4None();
function _M0DTPC16option6OptionGdE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGdE4Some.prototype.$tag = 1;
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
var _M0FPB21int64__to__string__js = (num, radix) => BigInt.asIntN(64, num).toString(radix);
function _M0TPB4IterGcE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
var _M0FPB13js__index__of = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (end === s.length) return s.indexOf(p, start);
  const i = s.substring(start, end).indexOf(p);
  return i < 0 ? i : start + i;
};
var _M0FPB13js__substring = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
var _M0FPB22js__code__unit__string = (c) => String.fromCharCode(c);
function _M0TPB5ArrayGcE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPB5ArrayGRP2161476577143_2dalt16admetric_2dguard9RankEntryE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function $i64_trunc_f64(a) {
  if (Number.isNaN(a)) return 0n;
  if (a >= 9223372036854775807) return 9223372036854775807n;
  if (a <= -9223372036854775808) return 9223372036854775808n;
  return BigInt.asUintN(64, BigInt(Math.trunc(a)));
}
function _M0TP2161476577143_2dalt16admetric_2dguard7Metrics(param0, param1, param2, param3) {
  this.ctr = param0;
  this.cpc = param1;
  this.cpm = param2;
  this.roas = param3;
}
function _M0TPB5ArrayGRPB5ArrayGsEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP2161476577143_2dalt16admetric_2dguard5IssueE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP2161476577143_2dalt16admetric_2dguard6Report(param0, param1) {
  this.total_rows = param0;
  this.issues = param1;
}
function _M0TP2161476577143_2dalt16admetric_2dguard12GroupSummary(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
  this.period = param0;
  this.group = param1;
  this.platform = param2;
  this.currency = param3;
  this.category = param4;
  this.impressions = param5;
  this.clicks = param6;
  this.spend = param7;
  this.revenue = param8;
  this.orders = param9;
  this.add_to_cart = param10;
  this.favorites = param11;
  this.interactions = param12;
}
function _M0TPB5ArrayGRP2161476577143_2dalt16admetric_2dguard12GroupSummaryE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP2161476577143_2dalt16admetric_2dguard13SummaryReport(param0, param1, param2, param3) {
  this.granularity = param0;
  this.groups = param1;
  this.issues = param2;
  this.skipped_rows = param3;
}
function _M0TPB5ArrayGRP2161476577143_2dalt16admetric_2dguard6DayRowE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP2161476577143_2dalt16admetric_2dguard6DayRow(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23) {
  this.date = param0;
  this.ordinal = param1;
  this.group = param2;
  this.platform = param3;
  this.currency = param4;
  this.category = param5;
  this.impressions = param6;
  this.clicks = param7;
  this.spend = param8;
  this.revenue = param9;
  this.has_revenue = param10;
  this.conversions = param11;
  this.has_conversions = param12;
  this.orders = param13;
  this.has_orders = param14;
  this.add_to_cart = param15;
  this.favorites = param16;
  this.interactions = param17;
  this.video_views = param18;
  this.video_3s = param19;
  this.video_complete = param20;
  this.checkouts = param21;
  this.video_2s = param22;
  this.video_6s = param23;
}
function _M0TPB5ArrayGRP2161476577143_2dalt16admetric_2dguard5AlertE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP2161476577143_2dalt16admetric_2dguard5Alert(param0, param1, param2, param3, param4, param5) {
  this.kind = param0;
  this.group = param1;
  this.platform = param2;
  this.currency = param3;
  this.date = param4;
  this.message = param5;
}
function _M0TP2161476577143_2dalt16admetric_2dguard9RankEntry(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26, param27) {
  this.group = param0;
  this.platform = param1;
  this.currency = param2;
  this.category = param3;
  this.impressions = param4;
  this.clicks = param5;
  this.spend = param6;
  this.revenue = param7;
  this.conversions = param8;
  this.orders = param9;
  this.add_to_cart = param10;
  this.favorites = param11;
  this.interactions = param12;
  this.video_views = param13;
  this.video_3s = param14;
  this.video_complete = param15;
  this.checkouts = param16;
  this.video_2s = param17;
  this.video_6s = param18;
  this.has_revenue = param19;
  this.has_conversions = param20;
  this.has_orders = param21;
  this.rank_ctr = param22;
  this.rank_cpc = param23;
  this.rank_roas = param24;
  this.ctr_early = param25;
  this.ctr_late = param26;
  this.flags = param27;
}
function _M0TPB5ArrayGdE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP2161476577143_2dalt16admetric_2dguard16PlatformInsightsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP2161476577143_2dalt16admetric_2dguard16PlatformInsights(param0, param1, param2, param3, param4, param5, param6) {
  this.platform = param0;
  this.currency = param1;
  this.category = param2;
  this.focus = param3;
  this.primary_metric = param4;
  this.ranking = param5;
  this.alerts = param6;
}
function _M0TP2161476577143_2dalt16admetric_2dguard8Insights(param0, param1, param2) {
  this.ranking = param0;
  this.alerts = param1;
  this.platforms = param2;
}
function _M0TPB5ArrayGUsdEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var _M0FP4161476577143_2dalt16admetric_2dguard3cmd3web17register__analyze = (f) => { globalThis.__admetricAnalyze = f; };
var _M0FP4161476577143_2dalt16admetric_2dguard3cmd3web26register__analyze__targets = (f) => { globalThis.__admetricAnalyzeTargets = f; };
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0MPB4Iter4nextN6constrS365GcE = 0;
var _M0MPB4Iter4nextN6constrS366GcE = 0;
var _M0MPB4Iter4IterN6constrS377GcE = 0;
var _M0FP2161476577143_2dalt16admetric_2dguard17platform__profileN6recordS1342 = new _M0TP2161476577143_2dalt16admetric_2dguard15PlatformProfile("Google Ads", "搜索广告", "USD", "完整支持 Search 关键词报表（按关键词看点击成本与转化率，官方转化率=转化/可追踪转化的互动，报表以点击近似）；Shopping/Performance Max/Display/Video 先做基础汇总", "keyword_conversion_rate");
var _M0FP2161476577143_2dalt16admetric_2dguard17platform__profileN6recordS1343 = new _M0TP2161476577143_2dalt16admetric_2dguard15PlatformProfile("TikTok Ads", "海外短视频投流", "USD", "看视频播放与转化：按报表实际列看 2 秒/6 秒播放率与完播率（无对应字段不判断，不套 3 秒标准）；播放高转化低先查落地页", "video_conversion_rate");
var _M0MPC16string10StringView4findN6constrS507 = 0;
var _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS875 = new _M0TPC16string10StringView("¥", 0, 1);
var _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS876 = new _M0TPC16string10StringView("", 0, 0);
var _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS877 = new _M0TPC16string10StringView("￥", 0, 1);
var _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS878 = new _M0TPC16string10StringView("", 0, 0);
var _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS879 = new _M0TPC16string10StringView("$", 0, 1);
var _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS880 = new _M0TPC16string10StringView("", 0, 0);
var _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS881 = new _M0TPC16string10StringView("€", 0, 1);
var _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS882 = new _M0TPC16string10StringView("", 0, 0);
var _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS883 = new _M0TPC16string10StringView("£", 0, 1);
var _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS884 = new _M0TPC16string10StringView("", 0, 0);
var _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS885 = new _M0TPC16string10StringView("USD", 0, 3);
var _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS886 = new _M0TPC16string10StringView("", 0, 0);
var _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS887 = new _M0TPC16string10StringView("CNY", 0, 3);
var _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS888 = new _M0TPC16string10StringView("", 0, 0);
var _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS889 = new _M0TPC16string10StringView("RMB", 0, 3);
var _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS890 = new _M0TPC16string10StringView("", 0, 0);
var _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS891 = new _M0TPC16string10StringView("元", 0, 1);
var _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS892 = new _M0TPC16string10StringView("", 0, 0);
var _M0FP2161476577143_2dalt16admetric_2dguard21validate__csv_2einnerN6recordS1039 = new _M0TP2161476577143_2dalt16admetric_2dguard5Issue(1, "empty_file", "", "", "", "CSV has no rows");
var _M0FP2161476577143_2dalt16admetric_2dguard21validate__csv_2einnerN6constrS1040 = new _M0DTPC16option6OptionGdE4Some(0);
var _M0FP2161476577143_2dalt16admetric_2dguard14summarize__csvN6recordS1162 = new _M0TP2161476577143_2dalt16admetric_2dguard5Issue(1, "missing_column", "campaign", "", "", "no campaign/ad group column; all rows grouped together");
var _M0FP2161476577143_2dalt16admetric_2dguard14summarize__csvN6constrS1163 = new _M0DTPC16option6OptionGdE4Some(0);
var _M0FP2161476577143_2dalt16admetric_2dguard16detect__currencyN6recordS1714 = new _M0TPC16string10StringView("usd", 0, 3);
var _M0FP2161476577143_2dalt16admetric_2dguard16detect__currencyN6recordS1715 = new _M0TPC16string10StringView("$", 0, 1);
var _M0FP2161476577143_2dalt16admetric_2dguard16detect__currencyN6recordS1716 = new _M0TPC16string10StringView("美元", 0, 2);
var _M0FP2161476577143_2dalt16admetric_2dguard16detect__currencyN6recordS1717 = new _M0TPC16string10StringView("cny", 0, 3);
var _M0FP2161476577143_2dalt16admetric_2dguard16detect__currencyN6recordS1718 = new _M0TPC16string10StringView("rmb", 0, 3);
var _M0FP2161476577143_2dalt16admetric_2dguard16detect__currencyN6recordS1719 = new _M0TPC16string10StringView("¥", 0, 1);
var _M0FP2161476577143_2dalt16admetric_2dguard16detect__currencyN6recordS1720 = new _M0TPC16string10StringView("￥", 0, 1);
var _M0FP2161476577143_2dalt16admetric_2dguard16detect__currencyN6recordS1721 = new _M0TPC16string10StringView("人民币", 0, 3);
var _M0FP2161476577143_2dalt16admetric_2dguard16detect__currencyN6recordS1722 = new _M0TPC16string10StringView("（元）", 0, 3);
var _M0FP2161476577143_2dalt16admetric_2dguard16detect__currencyN6recordS1723 = new _M0TPC16string10StringView("(元)", 0, 3);
var _M0FP2161476577143_2dalt16admetric_2dguard15normalize__dateN6recordS1738 = new _M0TPC16string10StringView("-", 0, 1);
var _M0FP2161476577143_2dalt16admetric_2dguard15normalize__dateN6recordS1739 = new _M0TPC16string10StringView("/", 0, 1);
var _M0FP2161476577143_2dalt16admetric_2dguard15normalize__dateN6recordS1740 = new _M0TPC16string10StringView("年", 0, 1);
var _M0FP2161476577143_2dalt16admetric_2dguard15normalize__dateN6recordS1741 = new _M0TPC16string10StringView("-", 0, 1);
var _M0FP2161476577143_2dalt16admetric_2dguard15normalize__dateN6recordS1742 = new _M0TPC16string10StringView("月", 0, 1);
var _M0FP2161476577143_2dalt16admetric_2dguard15normalize__dateN6recordS1743 = new _M0TPC16string10StringView("-", 0, 1);
var _M0FP2161476577143_2dalt16admetric_2dguard15normalize__dateN6recordS1744 = new _M0TPC16string10StringView("日", 0, 1);
var _M0FP2161476577143_2dalt16admetric_2dguard15normalize__dateN6recordS1745 = new _M0TPC16string10StringView("", 0, 0);
var _M0FP2161476577143_2dalt16admetric_2dguard15normalize__dateN6recordS1746 = new _M0TPC16string10StringView(",", 0, 1);
var _M0FP2161476577143_2dalt16admetric_2dguard15normalize__dateN6recordS1747 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0FP2161476577143_2dalt16admetric_2dguard15normalize__dateN6constrS1748 = 3;
var _M0FP2161476577143_2dalt16admetric_2dguard12usable__rowsN6constrS1858 = new _M0DTPC16option6OptionGdE4Some(0);
var _M0FP2161476577143_2dalt16admetric_2dguard12usable__rowsN6constrS1859 = new _M0DTPC16option6OptionGdE4Some(0);
var _M0FP2161476577143_2dalt16admetric_2dguard13split__joinedN9separatorS2133 = "\n@@@ADMETRIC_FILE@@@\n";
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPB5ArrayGsEEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGdEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGRP2161476577143_2dalt16admetric_2dguard5AlertE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPB5ArrayGsEEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGdE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGdEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP2161476577143_2dalt16admetric_2dguard5AlertE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP2161476577143_2dalt16admetric_2dguard5AlertE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGdE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGdE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP2161476577143_2dalt16admetric_2dguard5AlertE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP2161476577143_2dalt16admetric_2dguard5AlertE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGdE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGdE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function _M0IP016_24default__implPB7Compare2ltGsE(x, y) {
  return _M0IPC16string6StringPB7Compare7compare(x, y) < 0;
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPC16string6String21clamped__view_2einner(self, start, end) {
  const len = self.length;
  let lo;
  if (start <= 0) {
    lo = 0;
  } else {
    if (start >= len) {
      lo = len;
    } else {
      let _tmp;
      const _p = self.charCodeAt(start);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(start - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        lo = start + 1 | 0;
      } else {
        lo = start;
      }
    }
  }
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _e = _Some;
    if (_e <= 0) {
      hi = 0;
    } else {
      if (_e >= len) {
        hi = len;
      } else {
        let _tmp;
        const _p = self.charCodeAt(_e);
        if (_p >= 56320 && _p <= 57343) {
          const _p$2 = self.charCodeAt(_e - 1 | 0);
          _tmp = _p$2 >= 55296 && _p$2 <= 56319;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          hi = _e - 1 | 0;
        } else {
          hi = _e;
        }
      }
    }
  }
  return lo >= hi ? new _M0TPC16string10StringView(self, lo, lo) : new _M0TPC16string10StringView(self, lo, hi);
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  _M0IPB13StringBuilderPB6Logger11write__view(self, _M0MPC16string6String21clamped__view_2einner(value, start, start + len | 0));
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0MPB4Iter4nextGcE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === -1) {
    self.size_hint = _M0MPB4Iter4nextN6constrS366GcE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS365GcE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPC15int645Int6418to__string_2einner(self, radix) {
  return _M0FPB21int64__to__string__js(self, radix);
}
function _M0MPB4Iter4IterGcE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS377GcE;
  }
  return new _M0TPB4IterGcE(f, size_hint$2);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string10StringView4iter(self) {
  const start = self.start;
  const end = self.end;
  const index = new _M0TPB8MutLocalGiE(start);
  return _M0MPB4Iter4IterGcE(() => {
    if (index.val < end) {
      const c1 = self.str.charCodeAt(index.val);
      if (c1 >= 55296 && c1 <= 56319 && (index.val + 1 | 0) < self.end) {
        const c2 = self.str.charCodeAt(index.val + 1 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          index.val = index.val + 2 | 0;
          return _M0FPB32code__point__of__surrogate__pair(c1, c2);
        }
      }
      index.val = index.val + 1 | 0;
      return c1;
    } else {
      return -1;
    }
  }, undefined);
}
function _M0MPB13StringBuilder11write__iter(self, iter) {
  while (true) {
    const _bind = _M0MPB4Iter4nextGcE(iter);
    if (_bind === -1) {
      return;
    } else {
      const _Some = _bind;
      const _ch = _Some;
      _M0IPB13StringBuilderPB6Logger11write__char(self, _ch);
      continue;
    }
  }
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0FPB19kmp__failure__table(pattern) {
  const m = pattern.end - pattern.start | 0;
  const table = $make_array_len_and_init(m, 0);
  let k = 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < m) {
      const c = pattern.str.charCodeAt(pattern.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (i >>> 0 < table.length) {
        table[i] = k;
      } else {
        $oob();
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return table;
}
function _M0FPB24find__pattern__kmp__from(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = _M0FPB19kmp__failure__table(pattern);
  let k = 0;
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const c = target.str.charCodeAt(target.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (k === m) {
        return (i - m | 0) + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < candidate_end) {
      if (data.charCodeAt(pos) === first && data.charCodeAt(pos + last_offset | 0) === last) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB42find__two__anchor__candidate__from__string(data, start, candidate_end, first, last_offset, last) {
  return _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last);
}
function _M0FPB21string__ranges__equal(left, left_start, right, right_start, length) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < length) {
      if (left.charCodeAt(left_start + i | 0) !== right.charCodeAt(right_start + i | 0)) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FPB22find__by__two__anchors(target, pattern) {
  const target_len = target.end - target.start | 0;
  const pattern_len = pattern.end - pattern.start | 0;
  const target_start = target.start;
  const pattern_start = pattern.start;
  const last_offset = pattern_len - 1 | 0;
  const candidate_end = ((target_start + target_len | 0) - pattern_len | 0) + 1 | 0;
  const first = pattern.str.charCodeAt(pattern.start);
  const last = pattern.str.charCodeAt(pattern.start + last_offset | 0);
  const middle_len = last_offset - 1 | 0;
  let _tmp = target_start;
  let _tmp$2 = 0;
  while (true) {
    const pos = _tmp;
    const failures = _tmp$2;
    if (pos < candidate_end) {
      const found = _M0FPB42find__two__anchor__candidate__from__string(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if (_M0FPB21string__ranges__equal(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return _M0FPB24find__pattern__kmp__from(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0FPB13find__pattern(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = _M0FPB13js__index__of(target.str, target_start, target_start + (target.end - target.start | 0) | 0, _M0FPB13js__substring(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return _M0FPB22find__by__two__anchors(target, pattern);
  }
}
function _M0FPB24find__code__unit__scalar(data, start, end, code) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < end) {
      if (data.charCodeAt(pos) === code) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB30find__code__unit__from__string(data, start, end, code) {
  return (end - start | 0) <= 8 ? _M0FPB24find__code__unit__scalar(data, start, end, code) : _M0FPB13js__index__of(data, start, end, _M0FPB22js__code__unit__string(code));
}
function _M0FPB28find__code__unit__from__view(target, start, end, code) {
  const target_start = target.start;
  const found = _M0FPB30find__code__unit__from__string(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function _M0MPC16string10StringView16find__code__unit(self, code) {
  const found = _M0FPB28find__code__unit__from__view(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function _M0MPC16string10StringView4find(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return _M0MPC16string10StringView4findN6constrS507;
    }
    case 1: {
      return _M0MPC16string10StringView16find__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : _M0FPB13find__pattern(self, str);
    }
  }
}
function _M0MPC16string6String4find(self, str) {
  return _M0MPC16string10StringView4find(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC15array5Array13Array_2einnerGcE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGcE([], 0) : new _M0TPB5ArrayGcE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGRP2161476577143_2dalt16admetric_2dguard5AlertE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGcE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGdE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGRP2161476577143_2dalt16admetric_2dguard5AlertE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP2161476577143_2dalt16admetric_2dguard5AlertE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGcE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGdE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGdE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGRP2161476577143_2dalt16admetric_2dguard5AlertE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRP2161476577143_2dalt16admetric_2dguard5AlertE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRP2161476577143_2dalt16admetric_2dguard5AlertE(self, new_cap);
}
function _M0MPC15array5Array7reallocGcE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGcE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGcE(self, new_cap);
}
function _M0MPC15array5Array7reallocGdE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGdE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGdE(self, new_cap);
}
function _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGRP2161476577143_2dalt16admetric_2dguard5AlertE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGcE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGcE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGdE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGdE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0MPC16string10StringView8contains(self, str) {
  const _bind = str.end - str.start | 0;
  switch (_bind) {
    case 0: {
      return true;
    }
    case 1: {
      return _M0MPC16string10StringView20contains__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      const _bind$2 = _M0MPC16string10StringView4find(self, str);
      return !(_bind$2 === undefined);
    }
  }
}
function _M0MPC16string6String8contains(self, str) {
  return _M0MPC16string10StringView8contains(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC16string6String7replace(self, old, new$$) {
  const _bind = _M0MPC16string6String4find(self, old);
  if (_bind === undefined) {
    return self;
  } else {
    const _Some = _bind;
    const _end = _Some;
    const _self = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder11write__iter(_self, _M0MPC16string10StringView4iter(new _M0TPC16string10StringView(self, 0, _end)));
    _M0MPB13StringBuilder11write__iter(_self, _M0MPC16string10StringView4iter(new$$));
    _M0MPB13StringBuilder11write__iter(_self, _M0MPC16string10StringView4iter(new _M0TPC16string10StringView(self, _end + (old.end - old.start | 0) | 0, self.length)));
    const _p = _self;
    return _p.val;
  }
}
function _M0MPC16string6String17substring_2einner(self, start, end) {
  const len = self.length;
  let end$2;
  if (end === undefined) {
    end$2 = len;
  } else {
    const _Some = end;
    const _end = _Some;
    end$2 = _end;
  }
  return start >= 0 && (start <= end$2 && end$2 <= len) ? self.substring(start, end$2) : $panic();
}
function _M0IPC16string6StringPB7Compare7compare(self, other) {
  const len = self.length;
  const _bind = $compare_int(len, other.length);
  if (_bind === 0) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const x = self.charCodeAt(i);
        const y = other.charCodeAt(i);
        if (x !== y) {
          return x < y ? -1 : 1;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return 0;
  } else {
    return _bind;
  }
}
function _M0MPC16string6String9to__array(self) {
  const chars = _M0MPC15array5Array13Array_2einnerGcE(self.length);
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = self.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      _M0MPC15array5Array4pushGcE(chars, _decoded_char);
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return chars;
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array5Array20unsafe__make__uninitGRP2161476577143_2dalt16admetric_2dguard9RankEntryE(len) {
  return new _M0TPB5ArrayGRP2161476577143_2dalt16admetric_2dguard9RankEntryE(new Array(len), len);
}
function _M0MPC15array5Array20unsafe__make__uninitGiE(len) {
  return new _M0TPB5ArrayGiE(new Array(len), len);
}
function _M0MPC15array5Array12unsafe__blitGsE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPB5ArrayGsEEE(dst.buf, dst_offset, src.buf, src_offset, len);
}
function _M0MPC15array5Array4copyGsE(self) {
  const len = self.len;
  if (len === 0) {
    return new _M0TPB5ArrayGsE([], 0);
  }
  const arr = _M0MPC15array5Array20unsafe__make__uninitGRP2161476577143_2dalt16admetric_2dguard9RankEntryE(len);
  _M0MPC15array5Array12unsafe__blitGsE(arr, 0, self, 0, len);
  return arr;
}
function _M0MPC15array5Array8containsGsE(self, value) {
  const _bind = self.len;
  const _bind$2 = self.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const v = _bind$2[_];
      if (v === value) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return false;
    }
  }
}
function _M0FP2161476577143_2dalt16admetric_2dguard11trim__field(s) {
  const chars = _M0MPC16string6String9to__array(s);
  let start = 0;
  let end = chars.len;
  while (true) {
    let _tmp;
    if (start < end) {
      let _tmp$2;
      const _bind = start;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      if (chars.buf[_bind] === 32) {
        _tmp$2 = true;
      } else {
        const _bind$2 = start;
        if (_bind$2 < 0 || _bind$2 >= chars.len) {
          $panic();
        }
        _tmp$2 = chars.buf[_bind$2] === 9;
      }
      _tmp = _tmp$2;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      start = start + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    let _tmp;
    if (end > start) {
      let _tmp$2;
      const _bind = end - 1 | 0;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      if (chars.buf[_bind] === 32) {
        _tmp$2 = true;
      } else {
        const _bind$2 = end - 1 | 0;
        if (_bind$2 < 0 || _bind$2 >= chars.len) {
          $panic();
        }
        _tmp$2 = chars.buf[_bind$2] === 9;
      }
      _tmp = _tmp$2;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      end = end - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let i = start;
  while (true) {
    if (i < end) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _M0IPB13StringBuilderPB6Logger11write__char(out, chars.buf[_bind]);
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, col) {
  if (col >= 0 && col < row.len) {
    if (col < 0 || col >= row.len) {
      $panic();
    }
    return _M0FP2161476577143_2dalt16admetric_2dguard11trim__field(row.buf[col]);
  } else {
    return "";
  }
}
function _M0FP2161476577143_2dalt16admetric_2dguard13column__index(headers, names) {
  let i = 0;
  while (true) {
    if (i < headers.len) {
      const _bind = i;
      if (_bind < 0 || _bind >= headers.len) {
        $panic();
      }
      if (_M0MPC15array5Array8containsGsE(names, headers.buf[_bind])) {
        return i;
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return -1;
}
function _M0FP2161476577143_2dalt16admetric_2dguard14format__number(x) {
  const sign = x < 0 ? "-" : "";
  const abs_x = x < 0 ? -x : x;
  const scaled = $i64_trunc_f64(abs_x * 1000000 + 0.5);
  if (1000000n === 0n) {
    $panic();
  }
  const int_part = BigInt.asUintN(64, BigInt.asIntN(64, scaled) / BigInt.asIntN(64, 1000000n));
  if (1000000n === 0n) {
    $panic();
  }
  let frac = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asIntN(64, scaled) % BigInt.asIntN(64, 1000000n)))) | 0;
  if (frac === 0) {
    return `${sign}${_M0MPC15int645Int6418to__string_2einner(int_part, 10)}`;
  }
  const digits = new _M0TPB5ArrayGcE([], 0);
  let divisor = 100000;
  while (true) {
    if (divisor >= 1) {
      const _bind = _M0MPC16string6String9to__array("0123456789");
      const _bind$2 = frac / divisor | 0;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGcE(digits, _bind.buf[_bind$2]);
      frac = frac % divisor | 0;
      divisor = divisor / 10 | 0;
      continue;
    } else {
      break;
    }
  }
  let last = digits.len - 1 | 0;
  while (true) {
    let _tmp;
    if (last > 0) {
      const _bind = last;
      if (_bind < 0 || _bind >= digits.len) {
        $panic();
      }
      _tmp = digits.buf[_bind] === 48;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      last = last - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  out.val = `${out.val}${sign}`;
  const _p = _M0MPC15int645Int6418to__string_2einner(int_part, 10);
  out.val = `${out.val}${_p}`;
  _M0IPB13StringBuilderPB6Logger11write__char(out, 46);
  let i = 0;
  while (true) {
    if (i <= last) {
      const _bind = i;
      if (_bind < 0 || _bind >= digits.len) {
        $panic();
      }
      _M0IPB13StringBuilderPB6Logger11write__char(out, digits.buf[_bind]);
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP2161476577143_2dalt16admetric_2dguard5lower(s) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = _M0MPC16string6String9to__array(s);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const c = _bind$3[_];
      if (c >= 65 && c <= 90) {
        const _bind$4 = _M0MPC16string6String9to__array("abcdefghijklmnopqrstuvwxyz");
        const _bind$5 = c - 65 | 0;
        if (_bind$5 < 0 || _bind$5 >= _bind$4.len) {
          $panic();
        }
        _M0IPB13StringBuilderPB6Logger11write__char(out, _bind$4.buf[_bind$5]);
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(out, c);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP2161476577143_2dalt16admetric_2dguard20is__digit__or__comma(c) {
  return c >= 48 && c <= 57 || c === 44;
}
function _M0FP2161476577143_2dalt16admetric_2dguard13parse__number(raw) {
  const cleaned = _M0MPC16string6String7replace(_M0MPC16string6String7replace(_M0MPC16string6String7replace(_M0MPC16string6String7replace(_M0MPC16string6String7replace(_M0MPC16string6String7replace(_M0MPC16string6String7replace(_M0MPC16string6String7replace(_M0MPC16string6String7replace(_M0FP2161476577143_2dalt16admetric_2dguard11trim__field(raw), _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS875, _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS876), _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS877, _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS878), _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS879, _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS880), _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS881, _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS882), _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS883, _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS884), _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS885, _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS886), _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS887, _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS888), _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS889, _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS890), _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS891, _M0FP2161476577143_2dalt16admetric_2dguard13parse__numberN6recordS892);
  const chars = _M0MPC16string6String9to__array(_M0FP2161476577143_2dalt16admetric_2dguard11trim__field(cleaned));
  let end = chars.len;
  let percent = false;
  let _tmp;
  if (end > 0) {
    const _bind = end - 1 | 0;
    if (_bind < 0 || _bind >= chars.len) {
      $panic();
    }
    _tmp = chars.buf[_bind] === 37;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    percent = true;
    end = end - 1 | 0;
  }
  let i = 0;
  let sign = 1;
  let _tmp$2;
  if (i < end) {
    let _tmp$3;
    const _bind = i;
    if (_bind < 0 || _bind >= chars.len) {
      $panic();
    }
    if (chars.buf[_bind] === 45) {
      _tmp$3 = true;
    } else {
      const _bind$2 = i;
      if (_bind$2 < 0 || _bind$2 >= chars.len) {
        $panic();
      }
      _tmp$3 = chars.buf[_bind$2] === 43;
    }
    _tmp$2 = _tmp$3;
  } else {
    _tmp$2 = false;
  }
  if (_tmp$2) {
    const _bind = i;
    if (_bind < 0 || _bind >= chars.len) {
      $panic();
    }
    if (chars.buf[_bind] === 45) {
      sign = -1;
    }
    i = i + 1 | 0;
  }
  let value = 0;
  let digits = 0;
  while (true) {
    let _tmp$3;
    if (i < end) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _tmp$3 = _M0FP2161476577143_2dalt16admetric_2dguard20is__digit__or__comma(chars.buf[_bind]);
    } else {
      _tmp$3 = false;
    }
    if (_tmp$3) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      if (chars.buf[_bind] !== 44) {
        const _tmp$4 = value * 10;
        const _bind$2 = i;
        if (_bind$2 < 0 || _bind$2 >= chars.len) {
          $panic();
        }
        value = _tmp$4 + ((chars.buf[_bind$2] - 48 | 0) + 0);
        digits = digits + 1 | 0;
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3;
  if (i < end) {
    const _bind = i;
    if (_bind < 0 || _bind >= chars.len) {
      $panic();
    }
    _tmp$3 = chars.buf[_bind] === 46;
  } else {
    _tmp$3 = false;
  }
  if (_tmp$3) {
    i = i + 1 | 0;
    let scale = 0.1;
    while (true) {
      let _tmp$4;
      if (i < end) {
        const _bind = i;
        if (_bind < 0 || _bind >= chars.len) {
          $panic();
        }
        const _p = chars.buf[_bind];
        _tmp$4 = _p >= 48 && _p <= 57;
      } else {
        _tmp$4 = false;
      }
      if (_tmp$4) {
        const _tmp$5 = value;
        const _bind = i;
        if (_bind < 0 || _bind >= chars.len) {
          $panic();
        }
        value = _tmp$5 + ((chars.buf[_bind] - 48 | 0) + 0) * scale;
        scale = scale / 10;
        digits = digits + 1 | 0;
        i = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  if (digits === 0) {
    return _M0DTPC16option6OptionGdE4None__;
  }
  let _tmp$4;
  if (i < end) {
    let _tmp$5;
    const _bind = i;
    if (_bind < 0 || _bind >= chars.len) {
      $panic();
    }
    if (chars.buf[_bind] === 101) {
      _tmp$5 = true;
    } else {
      const _bind$2 = i;
      if (_bind$2 < 0 || _bind$2 >= chars.len) {
        $panic();
      }
      _tmp$5 = chars.buf[_bind$2] === 69;
    }
    _tmp$4 = _tmp$5;
  } else {
    _tmp$4 = false;
  }
  if (_tmp$4) {
    i = i + 1 | 0;
    let exp_sign = 1;
    let _tmp$5;
    if (i < end) {
      let _tmp$6;
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      if (chars.buf[_bind] === 45) {
        _tmp$6 = true;
      } else {
        const _bind$2 = i;
        if (_bind$2 < 0 || _bind$2 >= chars.len) {
          $panic();
        }
        _tmp$6 = chars.buf[_bind$2] === 43;
      }
      _tmp$5 = _tmp$6;
    } else {
      _tmp$5 = false;
    }
    if (_tmp$5) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      if (chars.buf[_bind] === 45) {
        exp_sign = -1;
      }
      i = i + 1 | 0;
    }
    let exp = 0;
    let exp_digits = 0;
    while (true) {
      let _tmp$6;
      if (i < end) {
        const _bind = i;
        if (_bind < 0 || _bind >= chars.len) {
          $panic();
        }
        const _p = chars.buf[_bind];
        _tmp$6 = _p >= 48 && _p <= 57;
      } else {
        _tmp$6 = false;
      }
      if (_tmp$6) {
        const _tmp$7 = Math.imul(exp, 10) | 0;
        const _bind = i;
        if (_bind < 0 || _bind >= chars.len) {
          $panic();
        }
        exp = _tmp$7 + (chars.buf[_bind] - 48 | 0) | 0;
        exp_digits = exp_digits + 1 | 0;
        i = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (exp_digits === 0) {
      return _M0DTPC16option6OptionGdE4None__;
    }
    let factor = 1;
    let k = 0;
    while (true) {
      if (k < exp) {
        factor = factor * 10;
        k = k + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    value = exp_sign > 0 ? value * factor : value / factor;
  }
  if (i !== end) {
    return _M0DTPC16option6OptionGdE4None__;
  }
  const result = sign * value;
  return new _M0DTPC16option6OptionGdE4Some(percent ? result / 100 : result);
}
function _M0FP2161476577143_2dalt16admetric_2dguard17within__tolerance(reported, computed, tolerance) {
  if (computed === 0) {
    return reported === 0;
  } else {
    const diff = reported - computed;
    const abs_diff = diff < 0 ? -diff : diff;
    const abs_computed = computed < 0 ? -computed : computed;
    return abs_diff / abs_computed <= tolerance;
  }
}
function _M0FP2161476577143_2dalt16admetric_2dguard13check__metric(row, headers, name, computed, tolerance, row_no, issues) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRP2161476577143_2dalt16admetric_2dguard9RankEntryE(headers.len);
  const _p$2 = headers.len;
  const _p$3 = headers.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0FP2161476577143_2dalt16admetric_2dguard5lower(_M0FP2161476577143_2dalt16admetric_2dguard11trim__field(_p$5));
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const col = _M0FP2161476577143_2dalt16admetric_2dguard13column__index(_p, new _M0TPB5ArrayGsE([name], 1));
  if (col < 0) {
    return undefined;
  }
  const text = _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, col);
  if (text === "") {
    return undefined;
  }
  const _bind = _M0FP2161476577143_2dalt16admetric_2dguard13parse__number(text);
  if (_bind.$tag === 1) {
    const _Some = _bind;
    const _reported = _Some._0;
    if (computed.$tag === 1) {
      const _Some$2 = computed;
      const _expected = _Some$2._0;
      if (!_M0FP2161476577143_2dalt16admetric_2dguard17within__tolerance(_reported, _expected, tolerance)) {
        _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(issues, new _M0TP2161476577143_2dalt16admetric_2dguard5Issue(row_no, "metric_mismatch", name, text, _M0FP2161476577143_2dalt16admetric_2dguard14format__number(_expected), `${name} reported ${text} but recomputed ${_M0FP2161476577143_2dalt16admetric_2dguard14format__number(_expected)}`));
        return;
      } else {
        return;
      }
    } else {
      _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(issues, new _M0TP2161476577143_2dalt16admetric_2dguard5Issue(row_no, "metric_mismatch", name, text, "", `${name} reported but denominator is zero`));
      return;
    }
  } else {
    return;
  }
}
function _M0FP2161476577143_2dalt16admetric_2dguard16compute__metrics(impressions, clicks, spend, revenue) {
  return new _M0TP2161476577143_2dalt16admetric_2dguard7Metrics(impressions > 0 ? new _M0DTPC16option6OptionGdE4Some(clicks / impressions) : _M0DTPC16option6OptionGdE4None__, clicks > 0 ? new _M0DTPC16option6OptionGdE4Some(spend / clicks) : _M0DTPC16option6OptionGdE4None__, impressions > 0 ? new _M0DTPC16option6OptionGdE4Some(spend / impressions * 1000) : _M0DTPC16option6OptionGdE4None__, spend > 0 ? new _M0DTPC16option6OptionGdE4Some(revenue / spend) : _M0DTPC16option6OptionGdE4None__);
}
function _M0FP2161476577143_2dalt16admetric_2dguard15column__aliases(field) {
  switch (field) {
    case "date": {
      return new _M0TPB5ArrayGsE(["date", "day", "reporting starts", "reporting start", "日期", "投放日期", "数据日期", "时间", "统计日期", "开始日期", "报表日期", "投放时间"], 12);
    }
    case "campaign": {
      return new _M0TPB5ArrayGsE(["keyword", "search term", "search keyword", "关键词", "搜索词", "campaign", "campaign name", "ad group", "adgroup", "ad group name", "ad set name", "adset name", "group", "ad name", "product name", "session campaign", "sponsored campaign", "广告组", "广告组名称", "广告系列", "广告系列名称", "系列名称", "广告计划", "广告计划名称", "推广计划", "推广计划名称", "计划名称", "计划", "广告名称", "推广单元", "单元名称", "商品名称", "宝贝名称", "笔记标题", "直播间名称"], 35);
    }
    case "impressions": {
      return new _M0TPB5ArrayGsE(["impressions", "impr", "impression", "sessions", "online store sessions", "展示", "展示量", "展示次数", "展示数", "展现量", "展现次数", "曝光", "曝光量", "曝光次数", "封面曝光量", "商品曝光量", "访客数"], 17);
    }
    case "clicks": {
      return new _M0TPB5ArrayGsE(["clicks", "link clicks", "clicks all", "all clicks", "点击", "点击量", "点击次数", "点击数", "链接点击", "链接点击次数", "商品点击次数", "商品点击量", "笔记点击量", "封面点击量"], 14);
    }
    case "spend": {
      return new _M0TPB5ArrayGsE(["spend", "cost", "amount spent", "amount spent usd", "amount spent cny", "total cost", "expense", "ad spend", "total spend", "花费", "消耗", "费用", "花费金额", "消耗金额", "总花费", "广告花费", "消费", "总消耗", "总消费", "广告消耗", "消耗元", "花费元", "消费元"], 23);
    }
    case "revenue": {
      return new _M0TPB5ArrayGsE(["revenue", "conv value", "conversion value", "conversions value", "total conversion value", "purchase conversion value", "purchases conversion value", "gmv", "7 day total sales", "total sales", "sales amount", "收入", "转化价值", "购买转化价值", "总收入", "成交金额", "总成交金额", "交易额", "支付金额", "订单金额", "销售额"], 21);
    }
    case "conversions": {
      return new _M0TPB5ArrayGsE(["conversions", "conversion", "purchases", "purchase", "转化", "转化次数", "转化量", "转化数", "购买", "购买次数", "支付订单数"], 11);
    }
    case "orders": {
      return new _M0TPB5ArrayGsE(["orders", "total orders", "7 day total orders", "7 day total orders #", "成交订单数", "成交笔数", "成交订单量", "订单量", "订单数", "直播成交订单数", "支付成交订单数"], 11);
    }
    case "add_to_cart": {
      return new _M0TPB5ArrayGsE(["add to cart", "adds to cart", "addtocart", "added to cart", "加购", "加购次数", "加购数", "加购量", "商品加购数", "加购物车数"], 10);
    }
    case "favorites": {
      return new _M0TPB5ArrayGsE(["favorites", "favourites", "wishlist adds", "收藏", "收藏数", "收藏量", "收藏宝贝数", "商品收藏数"], 8);
    }
    case "interactions": {
      return new _M0TPB5ArrayGsE(["interactions", "engagements", "post engagements", "互动量", "互动次数", "私信开口数", "私信数"], 7);
    }
    case "video_views": {
      return new _M0TPB5ArrayGsE(["video views", "live views", "视频播放量", "播放量", "播放次数", "直播观看人数", "观看人数", "直播间观看人数"], 8);
    }
    case "video_2s": {
      return new _M0TPB5ArrayGsE(["video_2s", "2-second video views", "2秒播放量", "2s播放量"], 4);
    }
    case "video_3s": {
      return new _M0TPB5ArrayGsE(["video_3s", "video 3s", "3-second video views", "video views at 3 seconds", "3秒播放量", "3s播放量", "3秒播放次数", "3秒完播量"], 8);
    }
    case "video_6s": {
      return new _M0TPB5ArrayGsE(["video_6s", "6-second video views", "6秒播放量", "6s播放量"], 4);
    }
    case "video_complete": {
      return new _M0TPB5ArrayGsE(["video_complete", "video complete", "video completions", "100% video views", "完播量", "完播次数", "完播人数"], 7);
    }
    case "checkouts": {
      return new _M0TPB5ArrayGsE(["checkouts", "checkouts initiated", "initiate checkout", "initiated checkouts", "发起结账", "结账次数", "发起结账次数"], 7);
    }
    default: {
      return new _M0TPB5ArrayGsE([], 0);
    }
  }
}
function _M0FP2161476577143_2dalt16admetric_2dguard11header__key(s) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = _M0MPC16string6String9to__array(_M0FP2161476577143_2dalt16admetric_2dguard5lower(_M0FP2161476577143_2dalt16admetric_2dguard11trim__field(s)));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const c = _bind$3[_];
      if (c !== 32 && (c !== 9 && (c !== 95 && (c !== 45 && (c !== 46 && (c !== 40 && (c !== 41 && (c !== 65288 && (c !== 65289 && (c !== 37 && (c !== 35 && c !== 47))))))))))) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, c);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, field) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRP2161476577143_2dalt16admetric_2dguard9RankEntryE(headers.len);
  const _p$2 = headers.len;
  const _p$3 = headers.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0FP2161476577143_2dalt16admetric_2dguard11header__key(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const keys = _p;
  const _bind = _M0FP2161476577143_2dalt16admetric_2dguard15column__aliases(field);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$2) {
      const alias = _bind$3[_];
      const key = _M0FP2161476577143_2dalt16admetric_2dguard11header__key(alias);
      let i = 0;
      while (true) {
        if (i < keys.len) {
          const _bind$4 = i;
          if (_bind$4 < 0 || _bind$4 >= keys.len) {
            $panic();
          }
          if (keys.buf[_bind$4] === key) {
            return i;
          }
          i = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return -1;
}
function _M0FP2161476577143_2dalt16admetric_2dguard14missing__value(row_no, field) {
  return new _M0TP2161476577143_2dalt16admetric_2dguard5Issue(row_no, "missing_value", field, "", "", `required field '${field}' is empty`);
}
function _M0FP2161476577143_2dalt16admetric_2dguard13numeric__cell(row, col, field, row_no, issues) {
  if (col < 0) {
    return _M0DTPC16option6OptionGdE4None__;
  }
  const text = _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, col);
  if (text === "") {
    _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(issues, _M0FP2161476577143_2dalt16admetric_2dguard14missing__value(row_no, field));
    return _M0DTPC16option6OptionGdE4None__;
  }
  const _bind = _M0FP2161476577143_2dalt16admetric_2dguard13parse__number(text);
  if (_bind.$tag === 1) {
    const _Some = _bind;
    const _value = _Some._0;
    if (_value < 0) {
      _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(issues, new _M0TP2161476577143_2dalt16admetric_2dguard5Issue(row_no, "negative_value", field, text, "", `${field} must not be negative`));
    }
    return new _M0DTPC16option6OptionGdE4Some(_value);
  } else {
    _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(issues, new _M0TP2161476577143_2dalt16admetric_2dguard5Issue(row_no, "invalid_number", field, text, "", `${field} is not a number`));
    return _M0DTPC16option6OptionGdE4None__;
  }
}
function _M0FP2161476577143_2dalt16admetric_2dguard10parse__csv(input) {
  const chars = _M0MPC16string6String9to__array(input);
  const rows = new _M0TPB5ArrayGRPB5ArrayGsEE([], 0);
  let row = new _M0TPB5ArrayGsE([], 0);
  const field = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let in_quotes = false;
  let field_started = false;
  let row_has_content = false;
  let i = 0;
  let _tmp;
  if (chars.len > 0) {
    if (0 >= chars.len) {
      $panic();
    }
    _tmp = chars.buf[0] === 65279;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    i = 1;
  }
  while (true) {
    if (i < chars.len) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      const c = chars.buf[_bind];
      if (in_quotes) {
        if (c === 34) {
          let _tmp$2;
          if ((i + 1 | 0) < chars.len) {
            const _bind$2 = i + 1 | 0;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            _tmp$2 = chars.buf[_bind$2] === 34;
          } else {
            _tmp$2 = false;
          }
          if (_tmp$2) {
            _M0IPB13StringBuilderPB6Logger11write__char(field, 34);
            i = i + 2 | 0;
          } else {
            in_quotes = false;
            i = i + 1 | 0;
          }
        } else {
          _M0IPB13StringBuilderPB6Logger11write__char(field, c);
          i = i + 1 | 0;
        }
      } else {
        if (c === 34 && !field_started) {
          in_quotes = true;
          field_started = true;
          row_has_content = true;
          i = i + 1 | 0;
        } else {
          if (c === 44) {
            _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(row, field.val);
            field.val = "";
            field_started = false;
            row_has_content = true;
            i = i + 1 | 0;
          } else {
            if (c === 10 || c === 13) {
              let _tmp$2;
              if (c === 13) {
                let _tmp$3;
                if ((i + 1 | 0) < chars.len) {
                  const _bind$2 = i + 1 | 0;
                  if (_bind$2 < 0 || _bind$2 >= chars.len) {
                    $panic();
                  }
                  _tmp$3 = chars.buf[_bind$2] === 10;
                } else {
                  _tmp$3 = false;
                }
                _tmp$2 = _tmp$3;
              } else {
                _tmp$2 = false;
              }
              if (_tmp$2) {
                i = i + 1 | 0;
              }
              i = i + 1 | 0;
              if (row_has_content || row.len > 0) {
                _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(row, field.val);
                _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(rows, row);
              }
              row = new _M0TPB5ArrayGsE([], 0);
              field.val = "";
              field_started = false;
              row_has_content = false;
            } else {
              _M0IPB13StringBuilderPB6Logger11write__char(field, c);
              field_started = true;
              row_has_content = true;
              i = i + 1 | 0;
            }
          }
        }
      }
      continue;
    } else {
      break;
    }
  }
  if (row_has_content || row.len > 0) {
    _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(row, field.val);
    _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(rows, row);
  }
  return rows;
}
function _M0FP2161476577143_2dalt16admetric_2dguard11parse__uint(s) {
  const chars = _M0MPC16string6String9to__array(s);
  if (chars.len === 0) {
    return undefined;
  }
  let value = 0;
  const _bind = chars.len;
  const _bind$2 = chars.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const c = _bind$2[_];
      if (c < 48 || c > 57) {
        return undefined;
      }
      value = (Math.imul(value, 10) | 0) + (c - 48 | 0) | 0;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return value;
}
function _M0FP2161476577143_2dalt16admetric_2dguard11split__char(s, sep) {
  const parts = new _M0TPB5ArrayGsE([], 0);
  const current = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = _M0MPC16string6String9to__array(s);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const c = _bind$3[_];
      if (c === sep) {
        _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(parts, current.val);
        current.val = "";
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(current, c);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(parts, current.val);
  return parts;
}
function _M0FP2161476577143_2dalt16admetric_2dguard11parse__date(s) {
  const parts = _M0FP2161476577143_2dalt16admetric_2dguard11split__char(s, 45);
  if (parts.len !== 3) {
    return undefined;
  }
  _L: {
    if (0 >= parts.len) {
      $panic();
    }
    const _bind = _M0FP2161476577143_2dalt16admetric_2dguard11parse__uint(parts.buf[0]);
    if (1 >= parts.len) {
      $panic();
    }
    const _bind$2 = _M0FP2161476577143_2dalt16admetric_2dguard11parse__uint(parts.buf[1]);
    if (2 >= parts.len) {
      $panic();
    }
    const _bind$3 = _M0FP2161476577143_2dalt16admetric_2dguard11parse__uint(parts.buf[2]);
    if (_bind === undefined) {
      break _L;
    } else {
      const _Some = _bind;
      const _year = _Some;
      if (_bind$2 === undefined) {
        break _L;
      } else {
        const _Some$2 = _bind$2;
        const _month = _Some$2;
        if (_bind$3 === undefined) {
          break _L;
        } else {
          const _Some$3 = _bind$3;
          const _day = _Some$3;
          if (_month < 1 || (_month > 12 || (_day < 1 || _day > 31))) {
            return undefined;
          }
          const y = _month <= 2 ? _year - 1 | 0 : _year;
          const era = (y >= 0 ? y : y - 399 | 0) / 400 | 0;
          const yoe = y - (Math.imul(era, 400) | 0) | 0;
          const mp = _month > 2 ? _month - 3 | 0 : _month + 9 | 0;
          const doy = ((((Math.imul(153, mp) | 0) + 2 | 0) / 5 | 0) + _day | 0) - 1 | 0;
          const doe = (((Math.imul(yoe, 365) | 0) + (yoe / 4 | 0) | 0) - (yoe / 100 | 0) | 0) + doy | 0;
          return (Math.imul(era, 146097) | 0) + doe | 0;
        }
      }
    }
  }
  return undefined;
}
function _M0FP2161476577143_2dalt16admetric_2dguard21validate__csv_2einner(input, tolerance) {
  const rows = _M0FP2161476577143_2dalt16admetric_2dguard10parse__csv(input);
  const issues = new _M0TPB5ArrayGRP2161476577143_2dalt16admetric_2dguard5IssueE([], 0);
  if (rows.len === 0) {
    _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(issues, _M0FP2161476577143_2dalt16admetric_2dguard21validate__csv_2einnerN6recordS1039);
    return new _M0TP2161476577143_2dalt16admetric_2dguard6Report(0, issues);
  }
  if (0 >= rows.len) {
    $panic();
  }
  const headers = rows.buf[0];
  const date_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "date");
  const impressions_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "impressions");
  const clicks_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "clicks");
  const spend_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "spend");
  const revenue_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "revenue");
  let required_buf = [{ _0: "date", _1: date_col }, { _0: "impressions", _1: impressions_col }, { _0: "clicks", _1: clicks_col }, { _0: "spend", _1: spend_col }];
  let required_len = 4;
  const _bind = required_len;
  const _bind$2 = required_buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const _foreach_element = _bind$2[_];
      const _name = _foreach_element._0;
      const _col = _foreach_element._1;
      if (_col < 0) {
        _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(issues, new _M0TP2161476577143_2dalt16admetric_2dguard5Issue(1, "missing_column", _name, "", "", `required column '${_name}' not found in header`));
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const seen_dates = new _M0TPB5ArrayGsE([], 0);
  let previous_day = undefined;
  let r = 1;
  while (true) {
    if (r < rows.len) {
      const _bind$3 = r;
      if (_bind$3 < 0 || _bind$3 >= rows.len) {
        $panic();
      }
      const row = rows.buf[_bind$3];
      const row_no = r + 1 | 0;
      if (date_col >= 0) {
        const date_text = _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, date_col);
        if (date_text === "") {
          _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(issues, _M0FP2161476577143_2dalt16admetric_2dguard14missing__value(row_no, "date"));
        } else {
          if (_M0MPC15array5Array8containsGsE(seen_dates, date_text)) {
            _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(issues, new _M0TP2161476577143_2dalt16admetric_2dguard5Issue(row_no, "duplicate_date", "date", date_text, "", `date ${date_text} appears more than once`));
          } else {
            _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(seen_dates, date_text);
          }
          const _bind$4 = _M0FP2161476577143_2dalt16admetric_2dguard11parse__date(date_text);
          if (_bind$4 === undefined) {
            _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(issues, new _M0TP2161476577143_2dalt16admetric_2dguard5Issue(row_no, "invalid_date", "date", date_text, "", "date is not in YYYY-MM-DD format"));
          } else {
            const _Some = _bind$4;
            const _day = _Some;
            const _bind$5 = previous_day;
            if (_bind$5 === undefined) {
            } else {
              const _Some$2 = _bind$5;
              const _prev = _Some$2;
              if ((_day - _prev | 0) > 1) {
                _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(issues, new _M0TP2161476577143_2dalt16admetric_2dguard5Issue(row_no, "date_gap", "date", date_text, "", `gap of ${_M0MPC13int3Int18to__string_2einner(_day - _prev | 0, 10)} days since previous row`));
              }
            }
            previous_day = _day;
          }
        }
      }
      const impressions = _M0FP2161476577143_2dalt16admetric_2dguard13numeric__cell(row, impressions_col, "impressions", row_no, issues);
      const clicks = _M0FP2161476577143_2dalt16admetric_2dguard13numeric__cell(row, clicks_col, "clicks", row_no, issues);
      const spend = _M0FP2161476577143_2dalt16admetric_2dguard13numeric__cell(row, spend_col, "spend", row_no, issues);
      let revenue;
      let _tmp$2;
      if (revenue_col >= 0) {
        const _p = _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, revenue_col);
        const _p$2 = "";
        _tmp$2 = !(_p === _p$2);
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        revenue = _M0FP2161476577143_2dalt16admetric_2dguard13numeric__cell(row, revenue_col, "revenue", row_no, issues);
      } else {
        revenue = _M0FP2161476577143_2dalt16admetric_2dguard21validate__csv_2einnerN6constrS1040;
      }
      if (impressions.$tag === 1) {
        const _Some = impressions;
        const _imp = _Some._0;
        if (clicks.$tag === 1) {
          const _Some$2 = clicks;
          const _clk = _Some$2._0;
          if (_imp === 0 && _clk > 0) {
            _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(issues, new _M0TP2161476577143_2dalt16admetric_2dguard5Issue(row_no, "clicks_without_impressions", "clicks", _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, clicks_col), "", "clicks reported with zero impressions"));
          }
        }
      }
      if (impressions.$tag === 1) {
        const _Some = impressions;
        const _imp = _Some._0;
        if (clicks.$tag === 1) {
          const _Some$2 = clicks;
          const _clk = _Some$2._0;
          if (spend.$tag === 1) {
            const _Some$3 = spend;
            const _sp = _Some$3._0;
            if (revenue.$tag === 1) {
              const _Some$4 = revenue;
              const _rev = _Some$4._0;
              const metrics = _M0FP2161476577143_2dalt16admetric_2dguard16compute__metrics(_imp, _clk, _sp, _rev);
              _M0FP2161476577143_2dalt16admetric_2dguard13check__metric(row, headers, "ctr", metrics.ctr, tolerance, row_no, issues);
              _M0FP2161476577143_2dalt16admetric_2dguard13check__metric(row, headers, "cpc", metrics.cpc, tolerance, row_no, issues);
              _M0FP2161476577143_2dalt16admetric_2dguard13check__metric(row, headers, "cpm", metrics.cpm, tolerance, row_no, issues);
              if (revenue_col >= 0) {
                _M0FP2161476577143_2dalt16admetric_2dguard13check__metric(row, headers, "roas", metrics.roas, tolerance, row_no, issues);
              }
            }
          }
        }
      }
      r = r + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP2161476577143_2dalt16admetric_2dguard6Report(rows.len - 1 | 0, issues);
}
function _M0FP2161476577143_2dalt16admetric_2dguard10exact__col(headers, name) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRP2161476577143_2dalt16admetric_2dguard9RankEntryE(headers.len);
  const _p$2 = headers.len;
  const _p$3 = headers.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0FP2161476577143_2dalt16admetric_2dguard5lower(_M0FP2161476577143_2dalt16admetric_2dguard11trim__field(_p$5));
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP2161476577143_2dalt16admetric_2dguard13column__index(_p, new _M0TPB5ArrayGsE([name], 1));
}
function _M0FP2161476577143_2dalt16admetric_2dguard12find__bucket(groups, period, group, platform, currency, category) {
  const _bind = groups.len;
  const _bind$2 = groups.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const bucket = _bind$2[_];
      if (bucket.period === period && (bucket.group === group && (bucket.platform === platform && bucket.currency === currency))) {
        return bucket;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const bucket = new _M0TP2161476577143_2dalt16admetric_2dguard12GroupSummary(period, group, platform, currency, category, 0, 0, 0, 0, 0, 0, 0, 0);
  _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(groups, bucket);
  return bucket;
}
function _M0FP2161476577143_2dalt16admetric_2dguard14usable__number(row, col) {
  if (col < 0) {
    return _M0DTPC16option6OptionGdE4None__;
  }
  const _bind = _M0FP2161476577143_2dalt16admetric_2dguard13parse__number(_M0FP2161476577143_2dalt16admetric_2dguard4cell(row, col));
  if (_bind.$tag === 1) {
    const _Some = _bind;
    const _value = _Some._0;
    return _value < 0 ? _M0DTPC16option6OptionGdE4None__ : new _M0DTPC16option6OptionGdE4Some(_value);
  } else {
    return _M0DTPC16option6OptionGdE4None__;
  }
}
function _M0FP2161476577143_2dalt16admetric_2dguard16optional__number(row, col) {
  if (col < 0 || _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, col) === "") {
    return 0;
  } else {
    const _bind = _M0FP2161476577143_2dalt16admetric_2dguard14usable__number(row, col);
    if (_bind.$tag === 1) {
      const _Some = _bind;
      return _Some._0;
    } else {
      return 0;
    }
  }
}
function _M0FP2161476577143_2dalt16admetric_2dguard17civil__from__days(z_in) {
  const z = z_in + 719468 | 0;
  const era = (z >= 0 ? z : z - 146096 | 0) / 146097 | 0;
  const doe = z - (Math.imul(era, 146097) | 0) | 0;
  const yoe = (((doe - (doe / 1460 | 0) | 0) + (doe / 36524 | 0) | 0) - (doe / 146096 | 0) | 0) / 365 | 0;
  const y = yoe + (Math.imul(era, 400) | 0) | 0;
  const doy = doe - (((Math.imul(365, yoe) | 0) + (yoe / 4 | 0) | 0) - (yoe / 100 | 0) | 0) | 0;
  const mp = ((Math.imul(5, doy) | 0) + 2 | 0) / 153 | 0;
  const d = (doy - (((Math.imul(153, mp) | 0) + 2 | 0) / 5 | 0) | 0) + 1 | 0;
  const m = mp < 10 ? mp + 3 | 0 : mp - 9 | 0;
  return { _0: m <= 2 ? y + 1 | 0 : y, _1: m, _2: d };
}
function _M0FP2161476577143_2dalt16admetric_2dguard4pad2(n) {
  return n < 10 ? `0${_M0MPC13int3Int18to__string_2einner(n, 10)}` : _M0MPC13int3Int18to__string_2einner(n, 10);
}
function _M0FP2161476577143_2dalt16admetric_2dguard10period__of(date_text, granularity) {
  const parts = _M0FP2161476577143_2dalt16admetric_2dguard11split__char(date_text, 45);
  if (parts.len !== 3) {
    return undefined;
  }
  _L: {
    if (0 >= parts.len) {
      $panic();
    }
    const _bind = _M0FP2161476577143_2dalt16admetric_2dguard11parse__uint(parts.buf[0]);
    if (1 >= parts.len) {
      $panic();
    }
    const _bind$2 = _M0FP2161476577143_2dalt16admetric_2dguard11parse__uint(parts.buf[1]);
    if (2 >= parts.len) {
      $panic();
    }
    const _bind$3 = _M0FP2161476577143_2dalt16admetric_2dguard11parse__uint(parts.buf[2]);
    if (_bind === undefined) {
      break _L;
    } else {
      const _Some = _bind;
      const _year = _Some;
      if (_bind$2 === undefined) {
        break _L;
      } else {
        const _Some$2 = _bind$2;
        const _month = _Some$2;
        if (_bind$3 === undefined) {
          break _L;
        } else {
          if (_month < 1 || _month > 12) {
            return undefined;
          }
          switch (granularity) {
            case 3: {
              return _M0MPC13int3Int18to__string_2einner(_year, 10);
            }
            case 1: {
              return `${_M0MPC13int3Int18to__string_2einner(_year, 10)}-${_M0FP2161476577143_2dalt16admetric_2dguard4pad2(_month)}`;
            }
            case 2: {
              return `${_M0MPC13int3Int18to__string_2einner(_year, 10)}-Q${_M0MPC13int3Int18to__string_2einner(((_month - 1 | 0) / 3 | 0) + 1 | 0, 10)}`;
            }
            default: {
              const _bind$4 = _M0FP2161476577143_2dalt16admetric_2dguard11parse__date(date_text);
              if (_bind$4 === undefined) {
                return undefined;
              } else {
                const _Some$3 = _bind$4;
                const _ordinal = _Some$3;
                const z = _ordinal - 719468 | 0;
                const monday_based = (((z + 3 | 0) % 7 | 0) + 7 | 0) % 7 | 0;
                const monday = z - monday_based | 0;
                const _bind$5 = _M0FP2161476577143_2dalt16admetric_2dguard17civil__from__days(monday);
                const _y = _bind$5._0;
                const _m = _bind$5._1;
                const _d = _bind$5._2;
                return `${_M0MPC13int3Int18to__string_2einner(_y, 10)}-${_M0FP2161476577143_2dalt16admetric_2dguard4pad2(_m)}-${_M0FP2161476577143_2dalt16admetric_2dguard4pad2(_d)}起一周`;
              }
            }
          }
        }
      }
    }
  }
  return undefined;
}
function _M0FP2161476577143_2dalt16admetric_2dguard13group__before(a, b) {
  const _p = a.period;
  const _p$2 = b.period;
  if (!(_p === _p$2)) {
    return _M0IP016_24default__implPB7Compare2ltGsE(a.period, b.period);
  } else {
    return _M0IP016_24default__implPB7Compare2ltGsE(a.group, b.group);
  }
}
function _M0FP2161476577143_2dalt16admetric_2dguard12sort__groups(groups) {
  let i = 1;
  while (true) {
    if (i < groups.len) {
      let j = i;
      while (true) {
        let _tmp;
        if (j > 0) {
          const _bind = j;
          if (_bind < 0 || _bind >= groups.len) {
            $panic();
          }
          const _tmp$2 = groups.buf[_bind];
          const _bind$2 = j - 1 | 0;
          if (_bind$2 < 0 || _bind$2 >= groups.len) {
            $panic();
          }
          _tmp = _M0FP2161476577143_2dalt16admetric_2dguard13group__before(_tmp$2, groups.buf[_bind$2]);
        } else {
          _tmp = false;
        }
        if (_tmp) {
          const _bind = j;
          if (_bind < 0 || _bind >= groups.len) {
            $panic();
          }
          const tmp = groups.buf[_bind];
          const _bind$2 = j;
          const _bind$3 = j - 1 | 0;
          if (_bind$3 < 0 || _bind$3 >= groups.len) {
            $panic();
          }
          const _bind$4 = groups.buf[_bind$3];
          if (_bind$2 < 0 || _bind$2 >= groups.len) {
            $panic();
          }
          groups.buf[_bind$2] = _bind$4;
          const _bind$5 = j - 1 | 0;
          if (_bind$5 < 0 || _bind$5 >= groups.len) {
            $panic();
          }
          groups.buf[_bind$5] = tmp;
          j = j - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      i = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP2161476577143_2dalt16admetric_2dguard14summarize__csv(input, granularity) {
  const checked = _M0FP2161476577143_2dalt16admetric_2dguard21validate__csv_2einner(input, 0.01);
  const issues = new _M0TPB5ArrayGRP2161476577143_2dalt16admetric_2dguard5IssueE([], 0);
  const _bind = checked.issues;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const issue = _bind$3[_];
      let _tmp$2;
      const _p = issue.kind;
      const _p$2 = "duplicate_date";
      if (!(_p === _p$2)) {
        const _p$3 = issue.kind;
        const _p$4 = "date_gap";
        _tmp$2 = !(_p$3 === _p$4);
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(issues, issue);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const rows = _M0FP2161476577143_2dalt16admetric_2dguard10parse__csv(input);
  const groups = new _M0TPB5ArrayGRP2161476577143_2dalt16admetric_2dguard12GroupSummaryE([], 0);
  let skipped = 0;
  if (rows.len === 0) {
    return new _M0TP2161476577143_2dalt16admetric_2dguard13SummaryReport(granularity, groups, issues, 0);
  }
  if (0 >= rows.len) {
    $panic();
  }
  const headers = rows.buf[0];
  const date_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "date");
  const group_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "campaign");
  const impressions_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "impressions");
  const clicks_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "clicks");
  const spend_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "spend");
  const revenue_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "revenue");
  const orders_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "orders");
  const cart_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "add_to_cart");
  const favorites_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "favorites");
  const interactions_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "interactions");
  const platform_col = _M0FP2161476577143_2dalt16admetric_2dguard10exact__col(headers, "platform");
  const currency_col = _M0FP2161476577143_2dalt16admetric_2dguard10exact__col(headers, "currency");
  const category_col = _M0FP2161476577143_2dalt16admetric_2dguard10exact__col(headers, "category");
  if (group_col < 0) {
    _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(issues, _M0FP2161476577143_2dalt16admetric_2dguard14summarize__csvN6recordS1162);
  }
  const seen_group_dates = new _M0TPB5ArrayGsE([], 0);
  let r = 1;
  while (true) {
    if (r < rows.len) {
      const _bind$4 = r;
      if (_bind$4 < 0 || _bind$4 >= rows.len) {
        $panic();
      }
      const row = rows.buf[_bind$4];
      const row_no = r + 1 | 0;
      const date_text = _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, date_col);
      const period = _M0FP2161476577143_2dalt16admetric_2dguard10period__of(date_text, granularity);
      let group_name;
      if (group_col < 0) {
        group_name = "全部广告";
      } else {
        const name = _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, group_col);
        if (name === "") {
          _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(issues, _M0FP2161476577143_2dalt16admetric_2dguard14missing__value(row_no, "campaign"));
          group_name = "未命名广告组";
        } else {
          group_name = name;
        }
      }
      const impressions = _M0FP2161476577143_2dalt16admetric_2dguard14usable__number(row, impressions_col);
      const clicks = _M0FP2161476577143_2dalt16admetric_2dguard14usable__number(row, clicks_col);
      const spend = _M0FP2161476577143_2dalt16admetric_2dguard14usable__number(row, spend_col);
      const revenue = revenue_col < 0 || _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, revenue_col) === "" ? _M0FP2161476577143_2dalt16admetric_2dguard14summarize__csvN6constrS1163 : _M0FP2161476577143_2dalt16admetric_2dguard14usable__number(row, revenue_col);
      _L: {
        _L$2: {
          if (period === undefined) {
            break _L$2;
          } else {
            const _Some = period;
            const _period_key = _Some;
            if (impressions.$tag === 1) {
              const _Some$2 = impressions;
              const _imp = _Some$2._0;
              if (clicks.$tag === 1) {
                const _Some$3 = clicks;
                const _clk = _Some$3._0;
                if (spend.$tag === 1) {
                  const _Some$4 = spend;
                  const _sp = _Some$4._0;
                  if (revenue.$tag === 1) {
                    const _Some$5 = revenue;
                    const _rev = _Some$5._0;
                    if (_imp === 0 && _clk > 0) {
                      skipped = skipped + 1 | 0;
                    } else {
                      const group_date = `${group_name}|${date_text}`;
                      if (_M0MPC15array5Array8containsGsE(seen_group_dates, group_date)) {
                        _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(issues, new _M0TP2161476577143_2dalt16admetric_2dguard5Issue(row_no, "duplicate_group_date", "date", date_text, "", `group '${group_name}' has more than one row on ${date_text}`));
                      } else {
                        _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(seen_group_dates, group_date);
                      }
                      const bucket = _M0FP2161476577143_2dalt16admetric_2dguard12find__bucket(groups, _period_key, group_name, _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, platform_col), _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, currency_col), _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, category_col));
                      bucket.impressions = bucket.impressions + _imp;
                      bucket.clicks = bucket.clicks + _clk;
                      bucket.spend = bucket.spend + _sp;
                      bucket.revenue = bucket.revenue + _rev;
                      bucket.orders = bucket.orders + _M0FP2161476577143_2dalt16admetric_2dguard16optional__number(row, orders_col);
                      bucket.add_to_cart = bucket.add_to_cart + _M0FP2161476577143_2dalt16admetric_2dguard16optional__number(row, cart_col);
                      bucket.favorites = bucket.favorites + _M0FP2161476577143_2dalt16admetric_2dguard16optional__number(row, favorites_col);
                      bucket.interactions = bucket.interactions + _M0FP2161476577143_2dalt16admetric_2dguard16optional__number(row, interactions_col);
                    }
                  } else {
                    break _L$2;
                  }
                } else {
                  break _L$2;
                }
              } else {
                break _L$2;
              }
            } else {
              break _L$2;
            }
          }
          break _L;
        }
        skipped = skipped + 1 | 0;
      }
      r = r + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0FP2161476577143_2dalt16admetric_2dguard12sort__groups(groups);
  return new _M0TP2161476577143_2dalt16admetric_2dguard13SummaryReport(granularity, groups, issues, skipped);
}
function _M0FP2161476577143_2dalt16admetric_2dguard14group__metrics(group) {
  return _M0FP2161476577143_2dalt16admetric_2dguard16compute__metrics(group.impressions, group.clicks, group.spend, group.revenue);
}
function _M0FP2161476577143_2dalt16admetric_2dguard17granularity__name(granularity) {
  switch (granularity) {
    case 0: {
      return "week";
    }
    case 1: {
      return "month";
    }
    case 2: {
      return "quarter";
    }
    default: {
      return "year";
    }
  }
}
function _M0FP2161476577143_2dalt16admetric_2dguard15friendly__issue(issue) {
  const _bind = issue.kind;
  switch (_bind) {
    case "missing_value": {
      return `${issue.field} 这一格是空的，先放一边待整理`;
    }
    case "missing_column": {
      return "没找到广告组这一列，全部行先归到一组";
    }
    case "duplicate_group_date": {
      return "同一广告组同一天有多行，汇总时已合并计算";
    }
    case "negative_value": {
      return `${issue.field} 是负数，先放一边待整理`;
    }
    case "invalid_number": {
      return `${issue.field} 不是数字格式，先放一边待整理`;
    }
    case "invalid_date": {
      return "日期格式没认出来，先放一边待整理";
    }
    case "clicks_without_impressions": {
      return "有点击但展示为 0，先放一边待整理";
    }
    case "metric_mismatch": {
      return `${issue.field} 与重算结果不一致，以重算为准`;
    }
    default: {
      return issue.message;
    }
  }
}
function _M0FP2161476577143_2dalt16admetric_2dguard12escape__pipe(s) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = _M0MPC16string6String9to__array(s);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const c = _bind$3[_];
      if (c === 124) {
        const _p = "\\|";
        out.val = `${out.val}${_p}`;
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(out, c);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP2161476577143_2dalt16admetric_2dguard13format__fixed(x, places) {
  let factor = 1;
  let i = 0;
  while (true) {
    if (i < places) {
      factor = factor * 10;
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const scaled = $i64_trunc_f64(x * factor + 0.5);
  const factor_int = $i64_trunc_f64(factor);
  if (factor_int === 0n) {
    $panic();
  }
  const int_part = BigInt.asUintN(64, BigInt.asIntN(64, scaled) / BigInt.asIntN(64, factor_int));
  if (factor_int === 0n) {
    $panic();
  }
  let frac = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asIntN(64, scaled) % BigInt.asIntN(64, factor_int)))) | 0;
  if (places === 0) {
    return _M0MPC15int645Int6418to__string_2einner(int_part, 10);
  }
  const digits = new _M0TPB5ArrayGcE([], 0);
  let divisor = (Number(BigInt.asIntN(32, factor_int)) | 0) / 10 | 0;
  while (true) {
    if (divisor >= 1) {
      const _bind = _M0MPC16string6String9to__array("0123456789");
      const _bind$2 = frac / divisor | 0;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGcE(digits, _bind.buf[_bind$2]);
      frac = frac % divisor | 0;
      divisor = divisor / 10 | 0;
      continue;
    } else {
      break;
    }
  }
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = _M0MPC15int645Int6418to__string_2einner(int_part, 10);
  out.val = `${out.val}${_p}`;
  _M0IPB13StringBuilderPB6Logger11write__char(out, 46);
  const _bind = digits.len;
  const _bind$2 = digits.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const d = _bind$2[_];
      _M0IPB13StringBuilderPB6Logger11write__char(out, d);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP2161476577143_2dalt16admetric_2dguard11fixed__text(value) {
  if (value.$tag === 1) {
    const _Some = value;
    const _v = _Some._0;
    return _M0FP2161476577143_2dalt16admetric_2dguard13format__fixed(_v, 2);
  } else {
    return "-";
  }
}
function _M0FP2161476577143_2dalt16admetric_2dguard13percent__text(value) {
  if (value.$tag === 1) {
    const _Some = value;
    const _v = _Some._0;
    return `${_M0FP2161476577143_2dalt16admetric_2dguard13format__fixed(_v * 100, 2)}%`;
  } else {
    return "-";
  }
}
function _M0FP2161476577143_2dalt16admetric_2dguard13markdown__row(period, name, group) {
  const metrics = _M0FP2161476577143_2dalt16admetric_2dguard14group__metrics(group);
  return `| ${period} | ${_M0FP2161476577143_2dalt16admetric_2dguard12escape__pipe(name)} | ${_M0FP2161476577143_2dalt16admetric_2dguard14format__number(group.impressions)} | ${_M0FP2161476577143_2dalt16admetric_2dguard14format__number(group.clicks)} | ${_M0FP2161476577143_2dalt16admetric_2dguard13format__fixed(group.spend, 2)} | ${_M0FP2161476577143_2dalt16admetric_2dguard13format__fixed(group.revenue, 2)} | ${_M0FP2161476577143_2dalt16admetric_2dguard13percent__text(metrics.ctr)} | ${_M0FP2161476577143_2dalt16admetric_2dguard11fixed__text(metrics.cpc)} | ${_M0FP2161476577143_2dalt16admetric_2dguard11fixed__text(metrics.cpm)} | ${_M0FP2161476577143_2dalt16admetric_2dguard11fixed__text(metrics.roas)} |`;
}
function _M0FP2161476577143_2dalt16admetric_2dguard21summary__to__markdown(report) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "| 时间段 | 广告组 | 展示 | 点击 | 花费 | 收入 | 点击率 | 每次点击成本 | 千次展示成本 | 收入回报 |\n";
  out.val = `${out.val}${_p}`;
  const _p$2 = "| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |\n";
  out.val = `${out.val}${_p$2}`;
  const _bind = report.groups;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const group = _bind$3[_];
      const _p$3 = _M0FP2161476577143_2dalt16admetric_2dguard13markdown__row(group.period, group.group, group);
      out.val = `${out.val}${_p$3}`;
      _M0IPB13StringBuilderPB6Logger11write__char(out, 10);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const currencies = new _M0TPB5ArrayGsE([], 0);
  const _bind$4 = report.groups;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const group = _bind$6[_];
      if (!_M0MPC15array5Array8containsGsE(currencies, group.currency)) {
        _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(currencies, group.currency);
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$7 = currencies.len;
  const _bind$8 = currencies.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$7) {
      const currency = _bind$8[_];
      const total = new _M0TP2161476577143_2dalt16admetric_2dguard12GroupSummary("合计", "", "", currency, "", 0, 0, 0, 0, 0, 0, 0, 0);
      const _p$3 = report.groups;
      let has_ad_platform;
      let _p$4;
      _L: {
        _L$2: {
          const _p$5 = _p$3.len;
          const _p$6 = _p$3.buf;
          let _tmp$4 = 0;
          while (true) {
            const _p$7 = _tmp$4;
            if (_p$7 < _p$5) {
              const _p$8 = _p$6[_p$7];
              let _tmp$5;
              if (_p$8.currency === currency) {
                let _tmp$6;
                const _p$9 = _p$8.platform;
                const _p$10 = "Shopify";
                if (!(_p$9 === _p$10)) {
                  const _p$11 = _p$8.platform;
                  const _p$12 = "";
                  _tmp$6 = !(_p$11 === _p$12);
                } else {
                  _tmp$6 = false;
                }
                _tmp$5 = _tmp$6;
              } else {
                _tmp$5 = false;
              }
              if (_tmp$5) {
                _p$4 = true;
                break _L$2;
              }
              _tmp$4 = _p$7 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          has_ad_platform = false;
          break _L;
        }
        has_ad_platform = _p$4;
      }
      const _bind$9 = report.groups;
      const _bind$10 = _bind$9.len;
      const _bind$11 = _bind$9.buf;
      let _tmp$4 = 0;
      while (true) {
        const _$2 = _tmp$4;
        if (_$2 < _bind$10) {
          const group = _bind$11[_$2];
          if (group.currency === currency) {
            total.impressions = total.impressions + group.impressions;
            total.clicks = total.clicks + group.clicks;
            total.spend = total.spend + group.spend;
            if (!(has_ad_platform && group.platform === "Shopify")) {
              total.revenue = total.revenue + group.revenue;
            }
            total.orders = total.orders + group.orders;
            total.add_to_cart = total.add_to_cart + group.add_to_cart;
            total.favorites = total.favorites + group.favorites;
            total.interactions = total.interactions + group.interactions;
          }
          _tmp$4 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const label = currencies.len <= 1 || currency === "" ? "合计" : `合计（${currency}）`;
      const _p$5 = _M0FP2161476577143_2dalt16admetric_2dguard13markdown__row(label, "", total);
      out.val = `${out.val}${_p$5}`;
      _M0IPB13StringBuilderPB6Logger11write__char(out, 10);
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (currencies.len > 1) {
    const _p$3 = "\n人民币与美元分开合计，不混算。";
    out.val = `${out.val}${_p$3}`;
  }
  const platform_names = new _M0TPB5ArrayGsE([], 0);
  const _bind$9 = report.groups;
  const _bind$10 = _bind$9.len;
  const _bind$11 = _bind$9.buf;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$10) {
      const group = _bind$11[_];
      let _tmp$5;
      const _p$3 = group.platform;
      const _p$4 = "";
      if (!(_p$3 === _p$4)) {
        _tmp$5 = !_M0MPC15array5Array8containsGsE(platform_names, group.platform);
      } else {
        _tmp$5 = false;
      }
      if (_tmp$5) {
        _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(platform_names, group.platform);
      }
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (platform_names.len > 1) {
    const _p$3 = "\n注：合计收入为各广告平台归因收入之和，同一订单可能被多个平台重复归因，不等同店铺实际销售额；店铺销售额与 MER 见总览。";
    out.val = `${out.val}${_p$3}`;
  }
  const _p$3 = "\n口径：周报按周一至周日（跨月周归入周一所在周），点击率/点击成本/千次展示成本/收入回报均以汇总总量重算，不取日均值平均。";
  out.val = `${out.val}${_p$3}`;
  if (report.skipped_rows > 0) {
    const _p$4 = `\n\n自动整理：${_M0MPC13int3Int18to__string_2einner(report.skipped_rows, 10)} 行待整理，未计入汇总（详见下方待整理行）。`;
    out.val = `${out.val}${_p$4}`;
  }
  if (report.issues.len > 0) {
    const _p$4 = "\n\n待整理行：";
    out.val = `${out.val}${_p$4}`;
    const _bind$12 = report.issues;
    const _bind$13 = _bind$12.len;
    const _bind$14 = _bind$12.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$13) {
        const issue = _bind$14[_];
        const _p$5 = `\n- 第 ${_M0MPC13int3Int18to__string_2einner(issue.row, 10)} 行：${_M0FP2161476577143_2dalt16admetric_2dguard15friendly__issue(issue)}`;
        out.val = `${out.val}${_p$5}`;
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  } else {
    const _p$4 = "\n\n自动整理：全部行已整理入表。";
    out.val = `${out.val}${_p$4}`;
  }
  return out.val;
}
function _M0FP2161476577143_2dalt16admetric_2dguard12json__metric(value) {
  if (value.$tag === 1) {
    const _Some = value;
    const _v = _Some._0;
    return _M0FP2161476577143_2dalt16admetric_2dguard14format__number(_v);
  } else {
    return "null";
  }
}
function _M0FP2161476577143_2dalt16admetric_2dguard12json__string(s) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(out, 34);
  const _bind = _M0MPC16string6String9to__array(s);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const c = _bind$3[_];
      if (c === 34) {
        const _p = "\\\"";
        out.val = `${out.val}${_p}`;
      } else {
        if (c === 92) {
          const _p = "\\\\";
          out.val = `${out.val}${_p}`;
        } else {
          if (c === 10) {
            const _p = "\\n";
            out.val = `${out.val}${_p}`;
          } else {
            if (c === 13) {
              const _p = "\\r";
              out.val = `${out.val}${_p}`;
            } else {
              if (c === 9) {
                const _p = "\\t";
                out.val = `${out.val}${_p}`;
              } else {
                if (c < 32) {
                  const _p = "\\u00";
                  out.val = `${out.val}${_p}`;
                  const hex = _M0MPC16string6String9to__array("0123456789abcdef");
                  const _bind$4 = c / 16 | 0;
                  if (_bind$4 < 0 || _bind$4 >= hex.len) {
                    $panic();
                  }
                  _M0IPB13StringBuilderPB6Logger11write__char(out, hex.buf[_bind$4]);
                  const _bind$5 = c % 16 | 0;
                  if (_bind$5 < 0 || _bind$5 >= hex.len) {
                    $panic();
                  }
                  _M0IPB13StringBuilderPB6Logger11write__char(out, hex.buf[_bind$5]);
                } else {
                  _M0IPB13StringBuilderPB6Logger11write__char(out, c);
                }
              }
            }
          }
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(out, 34);
  return out.val;
}
function _M0FP2161476577143_2dalt16admetric_2dguard17summary__to__json(report) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"granularity\":";
  out.val = `${out.val}${_p}`;
  const _p$2 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(_M0FP2161476577143_2dalt16admetric_2dguard17granularity__name(report.granularity));
  out.val = `${out.val}${_p$2}`;
  const _p$3 = ",\"skipped_rows\":";
  out.val = `${out.val}${_p$3}`;
  const _p$4 = _M0MPC13int3Int18to__string_2einner(report.skipped_rows, 10);
  out.val = `${out.val}${_p$4}`;
  const _p$5 = ",\"groups\":[";
  out.val = `${out.val}${_p$5}`;
  let first = true;
  const _bind = report.groups;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const group = _bind$3[_];
      if (!first) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
      }
      first = false;
      const metrics = _M0FP2161476577143_2dalt16admetric_2dguard14group__metrics(group);
      const _p$6 = "{\"period\":";
      out.val = `${out.val}${_p$6}`;
      const _p$7 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(group.period);
      out.val = `${out.val}${_p$7}`;
      const _p$8 = ",\"group\":";
      out.val = `${out.val}${_p$8}`;
      const _p$9 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(group.group);
      out.val = `${out.val}${_p$9}`;
      const _p$10 = ",\"impressions\":";
      out.val = `${out.val}${_p$10}`;
      const _p$11 = _M0FP2161476577143_2dalt16admetric_2dguard14format__number(group.impressions);
      out.val = `${out.val}${_p$11}`;
      const _p$12 = ",\"clicks\":";
      out.val = `${out.val}${_p$12}`;
      const _p$13 = _M0FP2161476577143_2dalt16admetric_2dguard14format__number(group.clicks);
      out.val = `${out.val}${_p$13}`;
      const _p$14 = ",\"spend\":";
      out.val = `${out.val}${_p$14}`;
      const _p$15 = _M0FP2161476577143_2dalt16admetric_2dguard14format__number(group.spend);
      out.val = `${out.val}${_p$15}`;
      const _p$16 = ",\"revenue\":";
      out.val = `${out.val}${_p$16}`;
      const _p$17 = _M0FP2161476577143_2dalt16admetric_2dguard14format__number(group.revenue);
      out.val = `${out.val}${_p$17}`;
      const _p$18 = ",\"platform\":";
      out.val = `${out.val}${_p$18}`;
      const _p$19 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(group.platform);
      out.val = `${out.val}${_p$19}`;
      const _p$20 = ",\"currency\":";
      out.val = `${out.val}${_p$20}`;
      const _p$21 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(group.currency);
      out.val = `${out.val}${_p$21}`;
      const _p$22 = ",\"category\":";
      out.val = `${out.val}${_p$22}`;
      const _p$23 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(group.category);
      out.val = `${out.val}${_p$23}`;
      const _p$24 = ",\"orders\":";
      out.val = `${out.val}${_p$24}`;
      const _p$25 = _M0FP2161476577143_2dalt16admetric_2dguard14format__number(group.orders);
      out.val = `${out.val}${_p$25}`;
      const _p$26 = ",\"add_to_cart\":";
      out.val = `${out.val}${_p$26}`;
      const _p$27 = _M0FP2161476577143_2dalt16admetric_2dguard14format__number(group.add_to_cart);
      out.val = `${out.val}${_p$27}`;
      const _p$28 = ",\"favorites\":";
      out.val = `${out.val}${_p$28}`;
      const _p$29 = _M0FP2161476577143_2dalt16admetric_2dguard14format__number(group.favorites);
      out.val = `${out.val}${_p$29}`;
      const _p$30 = ",\"interactions\":";
      out.val = `${out.val}${_p$30}`;
      const _p$31 = _M0FP2161476577143_2dalt16admetric_2dguard14format__number(group.interactions);
      out.val = `${out.val}${_p$31}`;
      const _p$32 = ",\"ctr\":";
      out.val = `${out.val}${_p$32}`;
      const _p$33 = _M0FP2161476577143_2dalt16admetric_2dguard12json__metric(metrics.ctr);
      out.val = `${out.val}${_p$33}`;
      const _p$34 = ",\"cpc\":";
      out.val = `${out.val}${_p$34}`;
      const _p$35 = _M0FP2161476577143_2dalt16admetric_2dguard12json__metric(metrics.cpc);
      out.val = `${out.val}${_p$35}`;
      const _p$36 = ",\"cpm\":";
      out.val = `${out.val}${_p$36}`;
      const _p$37 = _M0FP2161476577143_2dalt16admetric_2dguard12json__metric(metrics.cpm);
      out.val = `${out.val}${_p$37}`;
      const _p$38 = ",\"roas\":";
      out.val = `${out.val}${_p$38}`;
      const _p$39 = _M0FP2161476577143_2dalt16admetric_2dguard12json__metric(metrics.roas);
      out.val = `${out.val}${_p$39}`;
      _M0IPB13StringBuilderPB6Logger11write__char(out, 125);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$6 = "],\"issue_count\":";
  out.val = `${out.val}${_p$6}`;
  const _p$7 = _M0MPC13int3Int18to__string_2einner(report.issues.len, 10);
  out.val = `${out.val}${_p$7}`;
  const _p$8 = ",\"issues\":[";
  out.val = `${out.val}${_p$8}`;
  first = true;
  const _bind$4 = report.issues;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const issue = _bind$6[_];
      if (!first) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
      }
      first = false;
      const _p$9 = "{\"row\":";
      out.val = `${out.val}${_p$9}`;
      const _p$10 = _M0MPC13int3Int18to__string_2einner(issue.row, 10);
      out.val = `${out.val}${_p$10}`;
      const _p$11 = ",\"kind\":";
      out.val = `${out.val}${_p$11}`;
      const _p$12 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(issue.kind);
      out.val = `${out.val}${_p$12}`;
      const _p$13 = ",\"field\":";
      out.val = `${out.val}${_p$13}`;
      const _p$14 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(issue.field);
      out.val = `${out.val}${_p$14}`;
      const _p$15 = ",\"message\":";
      out.val = `${out.val}${_p$15}`;
      const _p$16 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(issue.message);
      out.val = `${out.val}${_p$16}`;
      _M0IPB13StringBuilderPB6Logger11write__char(out, 125);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$9 = "]}";
  out.val = `${out.val}${_p$9}`;
  return out.val;
}
function _M0FP2161476577143_2dalt16admetric_2dguard16report__to__json(report) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"total_rows\":";
  out.val = `${out.val}${_p}`;
  const _p$2 = _M0MPC13int3Int18to__string_2einner(report.total_rows, 10);
  out.val = `${out.val}${_p$2}`;
  const _p$3 = ",\"issue_count\":";
  out.val = `${out.val}${_p$3}`;
  const _p$4 = _M0MPC13int3Int18to__string_2einner(report.issues.len, 10);
  out.val = `${out.val}${_p$4}`;
  const _p$5 = ",\"issues\":[";
  out.val = `${out.val}${_p$5}`;
  let first = true;
  const _bind = report.issues;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const issue = _bind$3[_];
      if (!first) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
      }
      first = false;
      const _p$6 = "{\"row\":";
      out.val = `${out.val}${_p$6}`;
      const _p$7 = _M0MPC13int3Int18to__string_2einner(issue.row, 10);
      out.val = `${out.val}${_p$7}`;
      const _p$8 = ",\"kind\":";
      out.val = `${out.val}${_p$8}`;
      const _p$9 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(issue.kind);
      out.val = `${out.val}${_p$9}`;
      const _p$10 = ",\"field\":";
      out.val = `${out.val}${_p$10}`;
      const _p$11 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(issue.field);
      out.val = `${out.val}${_p$11}`;
      const _p$12 = ",\"reported\":";
      out.val = `${out.val}${_p$12}`;
      const _p$13 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(issue.reported);
      out.val = `${out.val}${_p$13}`;
      const _p$14 = ",\"computed\":";
      out.val = `${out.val}${_p$14}`;
      const _p$15 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(issue.computed);
      out.val = `${out.val}${_p$15}`;
      const _p$16 = ",\"message\":";
      out.val = `${out.val}${_p$16}`;
      const _p$17 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(issue.message);
      out.val = `${out.val}${_p$17}`;
      _M0IPB13StringBuilderPB6Logger11write__char(out, 125);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$6 = "]}";
  out.val = `${out.val}${_p$6}`;
  return out.val;
}
function _M0FP2161476577143_2dalt16admetric_2dguard17platform__profile(name) {
  _L: {
    _L$2: {
      switch (name) {
        case "巨量千川": {
          return new _M0TP2161476577143_2dalt16admetric_2dguard15PlatformProfile(name, "直播/短视频电商", "CNY", "看直播与短视频的成交成本、支付 ROI 和成交订单；花费涨了先看成交有没有跟上", "deal_cost");
        }
        case "巨量引擎": {
          return new _M0TP2161476577143_2dalt16admetric_2dguard15PlatformProfile(name, "信息流投流", "CNY", "看素材衰退（点击率与 3 秒播放率前后段对比）和转化成本；素材疲劳先换新再谈加预算", "conversion_cost");
        }
        case "磁力引擎": {
          return new _M0TP2161476577143_2dalt16admetric_2dguard15PlatformProfile(name, "直播投流", "CNY", "看直播观看人数到转化的漏斗：观看多、转化少先查直播间承接，再看转化成本", "live_conversion_rate");
        }
        case "腾讯广告": {
          return new _M0TP2161476577143_2dalt16admetric_2dguard15PlatformProfile(name, "社交投流", "CNY", "看曝光到点击再到转化的漏斗和转化成本；曝光大点击少先查定向与素材首图", "conversion_cost");
        }
        case "小红书聚光": {
          return new _M0TP2161476577143_2dalt16admetric_2dguard15PlatformProfile(name, "种草投流", "CNY", "看互动率与种草转化：互动量通常已包含收藏，收藏单列展示、不与互动相加，避免重复计算", "interaction_rate");
        }
        case "百度营销": {
          return new _M0TP2161476577143_2dalt16admetric_2dguard15PlatformProfile(name, "搜索广告", "CNY", "按关键词看点击成本和点击到转化的转化率；贵词无转化先降价或暂停", "keyword_conversion_rate");
        }
        case "淘宝万相台": {
          return new _M0TP2161476577143_2dalt16admetric_2dguard15PlatformProfile(name, "电商广告", "CNY", "看投入产出比、成交金额与成交笔数，再看加购收藏有没有转成成交", "roas");
        }
        case "京东京准通": {
          return new _M0TP2161476577143_2dalt16admetric_2dguard15PlatformProfile(name, "电商广告", "CNY", "看投产比、成交订单量和单均花费，再看加购收藏的成交转化", "roas");
        }
        case "拼多多": {
          return new _M0TP2161476577143_2dalt16admetric_2dguard15PlatformProfile(name, "电商广告", "CNY", "看投入产出比、交易额与成交笔数；平均点击花费涨了先看交易额跟没跟上", "roas");
        }
        case "Meta": {
          return new _M0TP2161476577143_2dalt16admetric_2dguard15PlatformProfile(name, "海外信息流", "USD", "销售目标先看 Purchase ROAS 与 Cost per Purchase（购买成本）和购买量；加购→结账→购买是事件计数、未必同一批用户，只作辅助诊断", "purchase_roas");
        }
        case "TikTok Ads": {
          break _L$2;
        }
        case "TikTok": {
          break _L$2;
        }
        case "Google Ads": {
          break _L;
        }
        case "Google": {
          break _L;
        }
        case "Amazon Ads": {
          return new _M0TP2161476577143_2dalt16admetric_2dguard15PlatformProfile(name, "跨境电商广告", "USD", "看广告销售占比（ACOS）和订单数：占比越低越健康，订单涨了再谈扩量", "acos");
        }
        case "Shopee Ads": {
          return new _M0TP2161476577143_2dalt16admetric_2dguard15PlatformProfile(name, "跨境电商广告", "USD", "看订单数与投入产出比（GMV/花费），再看加购有没有转成订单", "roas");
        }
        case "Lazada Sponsored": {
          return new _M0TP2161476577143_2dalt16admetric_2dguard15PlatformProfile(name, "跨境电商广告", "USD", "看订单数与投入产出比，再看加购到订单的转化", "roas");
        }
        case "Shopify": {
          return new _M0TP2161476577143_2dalt16admetric_2dguard15PlatformProfile(name, "独立站", "USD", "看订单数/会话数（每百次会话订单数，不等同 Shopify 官方店铺转化率）、订单数和客单价；流量没掉订单掉了先查结账环节", "orders_per_session");
        }
        default: {
          return new _M0TP2161476577143_2dalt16admetric_2dguard15PlatformProfile(name === "" ? "通用报表" : name, "通用报表", "", "看点击率、每次点击成本和收入回报", "roas");
        }
      }
    }
    return _M0FP2161476577143_2dalt16admetric_2dguard17platform__profileN6recordS1343;
  }
  return _M0FP2161476577143_2dalt16admetric_2dguard17platform__profileN6recordS1342;
}
function _M0FP2161476577143_2dalt16admetric_2dguard11daily__cost(row) {
  const deals = row.orders > 0 ? row.orders : row.conversions;
  const conv = row.conversions > 0 ? row.conversions : row.orders;
  _L: {
    _L$2: {
      _L$3: {
        const _bind = row.platform;
        switch (_bind) {
          case "巨量千川": {
            return { _0: "成交成本", _1: deals };
          }
          case "淘宝万相台": {
            break _L$3;
          }
          case "京东京准通": {
            break _L$3;
          }
          case "拼多多": {
            break _L$3;
          }
          case "Shopee Ads": {
            break _L$3;
          }
          case "Lazada Sponsored": {
            break _L$3;
          }
          case "Amazon Ads": {
            return { _0: "单均广告花费", _1: row.orders };
          }
          case "百度营销": {
            break _L$2;
          }
          case "Google Ads": {
            break _L$2;
          }
          case "Google": {
            break _L$2;
          }
          case "小红书聚光": {
            return { _0: "互动成本", _1: row.interactions > 0 ? row.interactions : row.favorites };
          }
          case "Meta": {
            return { _0: "购买成本", _1: conv };
          }
          case "巨量引擎": {
            break _L;
          }
          case "磁力引擎": {
            break _L;
          }
          case "腾讯广告": {
            break _L;
          }
          case "TikTok Ads": {
            break _L;
          }
          case "TikTok": {
            break _L;
          }
          default: {
            return { _0: "每次点击成本", _1: row.clicks };
          }
        }
      }
      return { _0: "单均花费", _1: deals };
    }
    return { _0: "关键词点击成本", _1: row.clicks };
  }
  return { _0: "转化成本", _1: conv };
}
function _M0FP2161476577143_2dalt16admetric_2dguard13daily__totals(mine) {
  const out = new _M0TPB5ArrayGRP2161476577143_2dalt16admetric_2dguard6DayRowE([], 0);
  const _bind = mine.len;
  const _bind$2 = mine.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const row = _bind$2[_];
      let merged = false;
      let i = 0;
      while (true) {
        if (i < out.len && !merged) {
          const _bind$3 = i;
          if (_bind$3 < 0 || _bind$3 >= out.len) {
            $panic();
          }
          if (out.buf[_bind$3].ordinal === row.ordinal) {
            const _bind$4 = i;
            if (_bind$4 < 0 || _bind$4 >= out.len) {
              $panic();
            }
            const d = out.buf[_bind$4];
            const _bind$5 = i;
            const _bind$6 = new _M0TP2161476577143_2dalt16admetric_2dguard6DayRow(d.date, d.ordinal, d.group, d.platform, d.currency, d.category, d.impressions + row.impressions, d.clicks + row.clicks, d.spend + row.spend, d.revenue + row.revenue, d.has_revenue || row.has_revenue, d.conversions + row.conversions, d.has_conversions || row.has_conversions, d.orders + row.orders, d.has_orders || row.has_orders, d.add_to_cart + row.add_to_cart, d.favorites + row.favorites, d.interactions + row.interactions, d.video_views + row.video_views, d.video_3s + row.video_3s, d.video_complete + row.video_complete, d.checkouts + row.checkouts, d.video_2s + row.video_2s, d.video_6s + row.video_6s);
            if (_bind$5 < 0 || _bind$5 >= out.len) {
              $panic();
            }
            out.buf[_bind$5] = _bind$6;
            merged = true;
          }
          i = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (!merged) {
        _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(out, row);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP2161476577143_2dalt16admetric_2dguard12group__names(rows) {
  const names = new _M0TPB5ArrayGsE([], 0);
  const _bind = rows.len;
  const _bind$2 = rows.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const row = _bind$2[_];
      if (!_M0MPC15array5Array8containsGsE(names, row.group)) {
        _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(names, row.group);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return names;
}
function _M0FP2161476577143_2dalt16admetric_2dguard18no__return__phrase(platform) {
  switch (platform) {
    case "巨量千川": {
      return "只花钱无成交";
    }
    case "淘宝万相台": {
      return "只花钱无成交";
    }
    case "京东京准通": {
      return "只花钱无成交";
    }
    case "拼多多": {
      return "只花钱无成交";
    }
    case "Shopee Ads": {
      return "只花钱无成交";
    }
    case "Lazada Sponsored": {
      return "只花钱无成交";
    }
    case "Amazon Ads": {
      return "只花钱无广告销售";
    }
    case "百度营销": {
      return "只花钱无转化";
    }
    case "Google Ads": {
      return "只花钱无转化";
    }
    case "Google": {
      return "只花钱无转化";
    }
    case "小红书聚光": {
      return "只花钱无互动转化";
    }
    case "Meta": {
      return "只花钱无购买";
    }
    case "磁力引擎": {
      return "只花钱无直播转化";
    }
    default: {
      return "只花钱不出单";
    }
  }
}
function _M0FP2161476577143_2dalt16admetric_2dguard8rows__of(rows, group) {
  const _p = new _M0TPB5ArrayGRP2161476577143_2dalt16admetric_2dguard6DayRowE([], 0);
  const _p$2 = rows.len;
  const _p$3 = rows.buf;
  let mine;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      if (_p$5.group === group) {
        _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(_p, _p$5);
      }
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      mine = _p;
      break;
    }
  }
  let i = 1;
  while (true) {
    if (i < mine.len) {
      let j = i;
      while (true) {
        let _tmp$2;
        if (j > 0) {
          const _bind = j;
          if (_bind < 0 || _bind >= mine.len) {
            $panic();
          }
          const _tmp$3 = mine.buf[_bind].ordinal;
          const _bind$2 = j - 1 | 0;
          if (_bind$2 < 0 || _bind$2 >= mine.len) {
            $panic();
          }
          _tmp$2 = _tmp$3 < mine.buf[_bind$2].ordinal;
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          const _bind = j;
          if (_bind < 0 || _bind >= mine.len) {
            $panic();
          }
          const tmp = mine.buf[_bind];
          const _bind$2 = j;
          const _bind$3 = j - 1 | 0;
          if (_bind$3 < 0 || _bind$3 >= mine.len) {
            $panic();
          }
          const _bind$4 = mine.buf[_bind$3];
          if (_bind$2 < 0 || _bind$2 >= mine.len) {
            $panic();
          }
          mine.buf[_bind$2] = _bind$4;
          const _bind$5 = j - 1 | 0;
          if (_bind$5 < 0 || _bind$5 >= mine.len) {
            $panic();
          }
          mine.buf[_bind$5] = tmp;
          j = j - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return mine;
}
function _M0FP2161476577143_2dalt16admetric_2dguard18spend__check__hint(platform) {
  switch (platform) {
    case "巨量千川": {
      return "确认是不是直播间预算或出价被改动";
    }
    case "磁力引擎": {
      return "确认是不是直播投放预算被改动";
    }
    case "百度营销": {
      return "确认是不是关键词出价被改动";
    }
    case "Google Ads": {
      return "确认是不是关键词出价被改动";
    }
    case "Google": {
      return "确认是不是关键词出价被改动";
    }
    case "淘宝万相台": {
      return "确认是不是活动预算被改动";
    }
    case "京东京准通": {
      return "确认是不是活动预算被改动";
    }
    case "拼多多": {
      return "确认是不是活动预算被改动";
    }
    case "Amazon Ads": {
      return "确认是不是竞价或预算被改动";
    }
    case "小红书聚光": {
      return "确认是不是笔记投放预算被改动";
    }
    case "Meta": {
      return "确认是不是预算或受众被改动";
    }
    default: {
      return "确认是不是预算或出价被改动";
    }
  }
}
function _M0FP2161476577143_2dalt16admetric_2dguard13build__alerts(rows, target_cpa, target_roas) {
  const alerts = new _M0TPB5ArrayGRP2161476577143_2dalt16admetric_2dguard5AlertE([], 0);
  if (rows.len === 0) {
    return alerts;
  }
  if (0 >= rows.len) {
    $panic();
  }
  const platform = rows.buf[0].platform;
  if (0 >= rows.len) {
    $panic();
  }
  const currency = rows.buf[0].currency;
  let account_spend = 0;
  let account_cost_den = 0;
  let group_days = 0;
  const _bind = _M0FP2161476577143_2dalt16admetric_2dguard12group__names(rows);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const name = _bind$3[_];
      const _bind$4 = _M0FP2161476577143_2dalt16admetric_2dguard13daily__totals(_M0FP2161476577143_2dalt16admetric_2dguard8rows__of(rows, name));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$5) {
          const day = _bind$6[_$2];
          account_spend = account_spend + day.spend;
          account_cost_den = account_cost_den + _M0FP2161476577143_2dalt16admetric_2dguard11daily__cost(day)._1;
          group_days = group_days + 1 | 0;
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const avg_daily_spend = group_days > 0 ? account_spend / (group_days + 0) : 0;
  const avg_cost = account_cost_den > 0 ? account_spend / account_cost_den : 0;
  const _bind$4 = _M0FP2161476577143_2dalt16admetric_2dguard12group__names(rows);
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const name = _bind$6[_];
      const mine = _M0FP2161476577143_2dalt16admetric_2dguard13daily__totals(_M0FP2161476577143_2dalt16admetric_2dguard8rows__of(rows, name));
      const no_return_days = new _M0TPB5ArrayGRP2161476577143_2dalt16admetric_2dguard6DayRowE([], 0);
      let i = 0;
      while (true) {
        if (i < mine.len) {
          const _bind$7 = i;
          if (_bind$7 < 0 || _bind$7 >= mine.len) {
            $panic();
          }
          const today = mine.buf[_bind$7];
          if (platform === "Shopify") {
            let _tmp$3;
            if (i > 0) {
              const _tmp$4 = today.ordinal;
              const _bind$8 = i - 1 | 0;
              if (_bind$8 < 0 || _bind$8 >= mine.len) {
                $panic();
              }
              _tmp$3 = _tmp$4 === (mine.buf[_bind$8].ordinal + 1 | 0);
            } else {
              _tmp$3 = false;
            }
            if (_tmp$3) {
              const _bind$8 = i - 1 | 0;
              if (_bind$8 < 0 || _bind$8 >= mine.len) {
                $panic();
              }
              const prev = mine.buf[_bind$8];
              if (prev.orders >= 10 && (today.orders <= prev.orders * 0.5 && today.impressions >= prev.impressions * 0.7)) {
                _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(alerts, new _M0TP2161476577143_2dalt16admetric_2dguard5Alert("orders_drop", name, platform, currency, today.date, `订单腰斩：${name} ${today.date} 订单 ${_M0FP2161476577143_2dalt16admetric_2dguard14format__number(today.orders)}，比前一天 ${_M0FP2161476577143_2dalt16admetric_2dguard14format__number(prev.orders)} 少了一半以上，访问量没怎么掉，先查结账与支付环节`));
              }
            }
          } else {
            const any_signal = today.has_revenue || (today.has_conversions || today.has_orders);
            const all_zero = (!today.has_revenue || today.revenue === 0) && ((!today.has_conversions || today.conversions === 0) && (!today.has_orders || today.orders === 0));
            if (today.spend >= avg_daily_spend * 0.5 && (today.spend > 0 && (any_signal && all_zero))) {
              _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(no_return_days, today);
            }
            let _tmp$3;
            if (i > 0) {
              const _tmp$4 = today.ordinal;
              const _bind$8 = i - 1 | 0;
              if (_bind$8 < 0 || _bind$8 >= mine.len) {
                $panic();
              }
              _tmp$3 = _tmp$4 === (mine.buf[_bind$8].ordinal + 1 | 0);
            } else {
              _tmp$3 = false;
            }
            if (_tmp$3) {
              const _bind$8 = i - 1 | 0;
              if (_bind$8 < 0 || _bind$8 >= mine.len) {
                $panic();
              }
              const prev = mine.buf[_bind$8];
              if (prev.spend >= avg_daily_spend * 0.3 && (today.spend >= prev.spend * 2 && (today.spend - prev.spend >= avg_daily_spend * 0.5 && today.spend >= avg_daily_spend))) {
                _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(alerts, new _M0TP2161476577143_2dalt16admetric_2dguard5Alert("spend_spike", name, platform, currency, today.date, `花费翻倍：${name} ${today.date} 花费 ${_M0FP2161476577143_2dalt16admetric_2dguard13format__fixed(today.spend, 2)}，是前一天 ${_M0FP2161476577143_2dalt16admetric_2dguard13format__fixed(prev.spend, 2)} 的 ${_M0FP2161476577143_2dalt16admetric_2dguard13format__fixed(today.spend / prev.spend, 1)} 倍（本平台平均每天每组花费 ${_M0FP2161476577143_2dalt16admetric_2dguard13format__fixed(avg_daily_spend, 2)}），${_M0FP2161476577143_2dalt16admetric_2dguard18spend__check__hint(platform)}`));
              }
              const _bind$9 = _M0FP2161476577143_2dalt16admetric_2dguard11daily__cost(today);
              const _cost_label = _bind$9._0;
              const _today_den = _bind$9._1;
              const _bind$10 = _M0FP2161476577143_2dalt16admetric_2dguard11daily__cost(prev);
              const _prev_den = _bind$10._1;
              const min_den = _cost_label === "关键词点击成本" || _cost_label === "每次点击成本" ? 50 : 20;
              if (_prev_den >= min_den && (_today_den >= min_den && today.spend >= avg_daily_spend * 0.5)) {
                const prev_cost = prev.spend / _prev_den;
                const today_cost = today.spend / _today_den;
                if (prev_cost > 0 && (today_cost >= prev_cost * 1.5 && today_cost > avg_cost)) {
                  _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(alerts, new _M0TP2161476577143_2dalt16admetric_2dguard5Alert("cpc_spike", name, platform, currency, today.date, `${_cost_label}暴涨：${name} ${today.date} ${_cost_label} ${_M0FP2161476577143_2dalt16admetric_2dguard13format__fixed(today_cost, 2)}，比前一天 ${_M0FP2161476577143_2dalt16admetric_2dguard13format__fixed(prev_cost, 2)} 涨了 ${_M0FP2161476577143_2dalt16admetric_2dguard13format__fixed((today_cost / prev_cost - 1) * 100, 0)}%（本平台平均${_cost_label} ${_M0FP2161476577143_2dalt16admetric_2dguard13format__fixed(avg_cost, 2)}）；单日成本波动大，结合转化量再判断`));
                }
              }
              if (platform === "Amazon Ads" && (today.revenue > 0 && (today.orders >= 3 && (today.spend / today.revenue > 0.5 && today.spend >= avg_daily_spend)))) {
                _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(alerts, new _M0TP2161476577143_2dalt16admetric_2dguard5Alert("acos_high", name, platform, currency, today.date, `广告销售占比偏高：${name} ${today.date} ACOS ${_M0FP2161476577143_2dalt16admetric_2dguard13percent__text(new _M0DTPC16option6OptionGdE4Some(today.spend / today.revenue))}，订单 ${_M0FP2161476577143_2dalt16admetric_2dguard14format__number(today.orders)}；是否偏高需结合类目毛利判断，再考虑降竞价或优化关键词`));
              }
            }
          }
          i = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let run_start = 0;
      while (true) {
        if (run_start < no_return_days.len) {
          let run_end = run_start;
          const _bind$7 = run_start;
          if (_bind$7 < 0 || _bind$7 >= no_return_days.len) {
            $panic();
          }
          let run_spend = no_return_days.buf[_bind$7].spend;
          while (true) {
            let _tmp$3;
            if ((run_end + 1 | 0) < no_return_days.len) {
              const _bind$8 = run_end + 1 | 0;
              if (_bind$8 < 0 || _bind$8 >= no_return_days.len) {
                $panic();
              }
              const _tmp$4 = no_return_days.buf[_bind$8].ordinal;
              const _bind$9 = run_end;
              if (_bind$9 < 0 || _bind$9 >= no_return_days.len) {
                $panic();
              }
              _tmp$3 = _tmp$4 === (no_return_days.buf[_bind$9].ordinal + 1 | 0);
            } else {
              _tmp$3 = false;
            }
            if (_tmp$3) {
              run_end = run_end + 1 | 0;
              const _tmp$4 = run_spend;
              const _bind$8 = run_end;
              if (_bind$8 < 0 || _bind$8 >= no_return_days.len) {
                $panic();
              }
              run_spend = _tmp$4 + no_return_days.buf[_bind$8].spend;
              continue;
            } else {
              break;
            }
          }
          const _bind$8 = run_start;
          if (_bind$8 < 0 || _bind$8 >= no_return_days.len) {
            $panic();
          }
          const first = no_return_days.buf[_bind$8];
          const _bind$9 = run_end;
          if (_bind$9 < 0 || _bind$9 >= no_return_days.len) {
            $panic();
          }
          const last = no_return_days.buf[_bind$9];
          const span = run_end === run_start ? first.date : `${first.date} 至 ${last.date} 连续 ${_M0MPC13int3Int18to__string_2einner((run_end - run_start | 0) + 1 | 0, 10)} 天`;
          const target_hit = target_cpa > 0 && run_spend >= target_cpa;
          if (target_hit || target_cpa <= 0 && (((run_end - run_start | 0) + 1 | 0) >= 2 || run_spend >= avg_daily_spend * 2)) {
            const _tmp$3 = first.date;
            const _tmp$4 = _M0FP2161476577143_2dalt16admetric_2dguard18no__return__phrase(platform);
            const _tmp$5 = _M0FP2161476577143_2dalt16admetric_2dguard13format__fixed(run_spend, 2);
            let _tmp$6;
            if (target_cpa > 0) {
              const multiple = run_spend / target_cpa;
              const level = multiple >= 3 ? "🔴 紧急" : multiple >= 2 ? "🟠 警告" : "🟡 观察";
              _tmp$6 = `，已消耗目标CPA（${_M0FP2161476577143_2dalt16admetric_2dguard13format__fixed(target_cpa, 2)}）的 ${_M0FP2161476577143_2dalt16admetric_2dguard13format__fixed(multiple, 1)} 倍 ${level}`;
            } else {
              _tmp$6 = `（未设置目标CPA，按历史基线判断：本平台平均每天每组花费 ${_M0FP2161476577143_2dalt16admetric_2dguard13format__fixed(avg_daily_spend, 2)}）`;
            }
            _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(alerts, new _M0TP2161476577143_2dalt16admetric_2dguard5Alert("spend_no_return", name, platform, currency, _tmp$3, `${_tmp$4}：${name} ${span} 共花费 ${_tmp$5}${_tmp$6}${target_roas > 0 ? `；目标ROAS ${_M0FP2161476577143_2dalt16admetric_2dguard13format__fixed(target_roas, 2)}，当前无回报` : ""}；近期转化可能尚未完整回传，建议核对承接页与归因窗口后再决定观察、降预算或暂停`));
          }
          run_start = run_end + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return alerts;
}
function _M0FP2161476577143_2dalt16admetric_2dguard13ratio__halves(mine, num, den, min_den, min_early_num) {
  if (mine.len < 2) {
    return { _0: _M0DTPC16option6OptionGdE4None__, _1: _M0DTPC16option6OptionGdE4None__ };
  }
  if (0 >= mine.len) {
    $panic();
  }
  const first_day = mine.buf[0].ordinal;
  const _bind = mine.len - 1 | 0;
  if (_bind < 0 || _bind >= mine.len) {
    $panic();
  }
  const last_day = mine.buf[_bind].ordinal;
  if ((last_day - first_day | 0) < 3) {
    return { _0: _M0DTPC16option6OptionGdE4None__, _1: _M0DTPC16option6OptionGdE4None__ };
  }
  const start_day = (last_day - first_day | 0) >= 6 ? first_day + 1 | 0 : first_day;
  const midpoint = (start_day + last_day | 0) / 2 | 0;
  let early_num = 0;
  let early_den = 0;
  let late_num = 0;
  let late_den = 0;
  const _bind$2 = mine.len;
  const _bind$3 = mine.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const row = _bind$3[_];
      if (row.ordinal < start_day) {
      } else {
        if (row.ordinal <= midpoint) {
          early_num = early_num + num(row);
          early_den = early_den + den(row);
        } else {
          late_num = late_num + num(row);
          late_den = late_den + den(row);
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (early_den < min_den || (late_den < min_den || early_num < min_early_num)) {
    return { _0: _M0DTPC16option6OptionGdE4None__, _1: _M0DTPC16option6OptionGdE4None__ };
  }
  return { _0: new _M0DTPC16option6OptionGdE4Some(early_num / early_den), _1: new _M0DTPC16option6OptionGdE4Some(late_num / late_den) };
}
function _M0FP2161476577143_2dalt16admetric_2dguard11ctr__halves(mine) {
  return _M0FP2161476577143_2dalt16admetric_2dguard13ratio__halves(mine, (r) => r.clicks, (r) => r.impressions, 1000, 30);
}
function _M0FP2161476577143_2dalt16admetric_2dguard14entry__metrics(entry) {
  return _M0FP2161476577143_2dalt16admetric_2dguard16compute__metrics(entry.impressions, entry.clicks, entry.spend, entry.revenue);
}
function _M0FP2161476577143_2dalt16admetric_2dguard13focus__metric(entry) {
  const deals = entry.orders > 0 ? entry.orders : entry.conversions;
  const conv = entry.conversions > 0 ? entry.conversions : entry.orders;
  const _bind = _M0FP2161476577143_2dalt16admetric_2dguard17platform__profile(entry.platform).primary_metric;
  switch (_bind) {
    case "deal_cost": {
      const _p = entry.spend;
      return { _0: "成交成本", _1: deals > 0 ? new _M0DTPC16option6OptionGdE4Some(_p / deals) : _M0DTPC16option6OptionGdE4None__, _2: false, _3: false };
    }
    case "conversion_cost": {
      const _p$2 = entry.spend;
      return { _0: "转化成本", _1: conv > 0 ? new _M0DTPC16option6OptionGdE4Some(_p$2 / conv) : _M0DTPC16option6OptionGdE4None__, _2: false, _3: false };
    }
    case "live_conversion_rate": {
      const _p$3 = entry.video_views;
      return { _0: "直播观看转化率", _1: _p$3 > 0 ? new _M0DTPC16option6OptionGdE4Some(conv / _p$3) : _M0DTPC16option6OptionGdE4None__, _2: true, _3: true };
    }
    case "interaction_rate": {
      const _p$4 = entry.interactions > 0 ? entry.interactions : entry.favorites;
      const _p$5 = entry.impressions;
      return { _0: "互动率（收藏单列）", _1: _p$5 > 0 ? new _M0DTPC16option6OptionGdE4Some(_p$4 / _p$5) : _M0DTPC16option6OptionGdE4None__, _2: true, _3: true };
    }
    case "keyword_conversion_rate": {
      const _p$6 = entry.clicks;
      return { _0: "关键词转化率", _1: _p$6 > 0 ? new _M0DTPC16option6OptionGdE4Some(conv / _p$6) : _M0DTPC16option6OptionGdE4None__, _2: true, _3: true };
    }
    case "purchase_roas": {
      const _p$7 = entry.revenue;
      const _p$8 = entry.spend;
      return { _0: "Purchase ROAS", _1: _p$8 > 0 ? new _M0DTPC16option6OptionGdE4Some(_p$7 / _p$8) : _M0DTPC16option6OptionGdE4None__, _2: true, _3: false };
    }
    case "video_conversion_rate": {
      const _p$9 = entry.video_views;
      return { _0: "播放转化率", _1: _p$9 > 0 ? new _M0DTPC16option6OptionGdE4Some(conv / _p$9) : _M0DTPC16option6OptionGdE4None__, _2: true, _3: true };
    }
    case "acos": {
      const _p$10 = entry.spend;
      const _p$11 = entry.revenue;
      return { _0: "广告销售占比ACOS", _1: _p$11 > 0 ? new _M0DTPC16option6OptionGdE4Some(_p$10 / _p$11) : _M0DTPC16option6OptionGdE4None__, _2: false, _3: true };
    }
    case "orders_per_session": {
      const _p$12 = entry.orders;
      const _p$13 = entry.impressions;
      return { _0: "订单数/会话数", _1: _p$13 > 0 ? new _M0DTPC16option6OptionGdE4Some(_p$12 / _p$13) : _M0DTPC16option6OptionGdE4None__, _2: true, _3: true };
    }
    default: {
      const _tmp = entry.platform === "淘宝万相台" || (entry.platform === "京东京准通" || entry.platform === "拼多多") ? "投入产出比" : "收入回报";
      const _p$14 = entry.revenue;
      const _p$15 = entry.spend;
      return { _0: _tmp, _1: _p$15 > 0 ? new _M0DTPC16option6OptionGdE4Some(_p$14 / _p$15) : _M0DTPC16option6OptionGdE4None__, _2: true, _3: false };
    }
  }
}
function _M0FP2161476577143_2dalt16admetric_2dguard13entry__before(a, b) {
  const a_small = a.impressions < 1000 || a.clicks < 20;
  const b_small = b.impressions < 1000 || b.clicks < 20;
  if (!(a_small === b_small)) {
    return b_small;
  }
  const _bind = _M0FP2161476577143_2dalt16admetric_2dguard13focus__metric(a);
  const _va = _bind._1;
  const _higher_better = _bind._2;
  const _bind$2 = _M0FP2161476577143_2dalt16admetric_2dguard13focus__metric(b);
  const _vb = _bind$2._1;
  if (_va.$tag === 1) {
    const _Some = _va;
    const _x = _Some._0;
    if (_vb.$tag === 1) {
      const _Some$2 = _vb;
      const _y = _Some$2._0;
      if (_x !== _y) {
        return _higher_better ? _x > _y : _x < _y;
      }
    } else {
      return true;
    }
  } else {
    if (_vb.$tag === 1) {
      return false;
    }
  }
  const ma = _M0FP2161476577143_2dalt16admetric_2dguard14entry__metrics(a);
  const mb = _M0FP2161476577143_2dalt16admetric_2dguard14entry__metrics(b);
  const _bind$3 = ma.ctr;
  const _bind$4 = mb.ctr;
  if (_bind$3.$tag === 1) {
    const _Some = _bind$3;
    const _x = _Some._0;
    if (_bind$4.$tag === 1) {
      const _Some$2 = _bind$4;
      const _y = _Some$2._0;
      if (_x !== _y) {
        return _x > _y;
      }
    } else {
      return true;
    }
  } else {
    if (_bind$4.$tag === 1) {
      return false;
    }
  }
  return a.spend > b.spend;
}
function _M0FP2161476577143_2dalt16admetric_2dguard11focus__text(entry) {
  const _bind = _M0FP2161476577143_2dalt16admetric_2dguard13focus__metric(entry);
  const _label = _bind._0;
  const _value = _bind._1;
  const _is_percent = _bind._3;
  const main = `${_label} ${_is_percent ? _M0FP2161476577143_2dalt16admetric_2dguard13percent__text(_value) : _M0FP2161476577143_2dalt16admetric_2dguard11fixed__text(_value)}`;
  const conv = entry.conversions > 0 ? entry.conversions : entry.orders;
  _L: {
    const _bind$2 = entry.platform;
    switch (_bind$2) {
      case "Meta": {
        let text = main;
        if (conv > 0) {
          text = `${text} · Cost per Purchase ${_M0FP2161476577143_2dalt16admetric_2dguard13format__fixed(entry.spend / conv, 2)}`;
        }
        if (entry.add_to_cart > 0) {
          text = `${text} · 加购到购买率(辅助,事件计数) ${_M0FP2161476577143_2dalt16admetric_2dguard13percent__text(new _M0DTPC16option6OptionGdE4Some(conv / entry.add_to_cart))}`;
        }
        return text;
      }
      case "TikTok Ads": {
        break _L;
      }
      case "TikTok": {
        break _L;
      }
      case "小红书聚光": {
        return `${main} · 收藏 ${_M0FP2161476577143_2dalt16admetric_2dguard14format__number(entry.favorites)}（不与互动相加）`;
      }
      default: {
        return main;
      }
    }
  }
  let text = main;
  if (entry.video_views > 0 && entry.video_6s > 0) {
    text = `${text} · 6秒播放率 ${_M0FP2161476577143_2dalt16admetric_2dguard13percent__text(new _M0DTPC16option6OptionGdE4Some(entry.video_6s / entry.video_views))}`;
  }
  if (entry.video_views > 0 && entry.video_2s > 0) {
    text = `${text} · 2秒播放率 ${_M0FP2161476577143_2dalt16admetric_2dguard13percent__text(new _M0DTPC16option6OptionGdE4Some(entry.video_2s / entry.video_views))}`;
  }
  if (entry.video_views > 0 && entry.video_complete > 0) {
    text = `${text} · 完播率 ${_M0FP2161476577143_2dalt16admetric_2dguard13percent__text(new _M0DTPC16option6OptionGdE4Some(entry.video_complete / entry.video_views))}`;
  }
  return text;
}
function _M0FP2161476577143_2dalt16admetric_2dguard15platform__flags(platform, mine, impressions, clicks, spend, revenue, conversions, orders, add_to_cart, favorites, interactions, video_views, checkouts, has_revenue, has_conversions, has_orders, ctr_early, ctr_late, target_cpa, target_roas) {
  const flags = new _M0TPB5ArrayGsE([], 0);
  const data_insufficient = impressions < 1000 || clicks < 20;
  if (data_insufficient) {
    _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(flags, `数据不足：展示 ${_M0FP2161476577143_2dalt16admetric_2dguard14format__number(impressions)}、点击 ${_M0FP2161476577143_2dalt16admetric_2dguard14format__number(clicks)}，样本太小，暂不下结论`);
    return flags;
  }
  const creative_platform = _M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["", "巨量千川", "巨量引擎", "磁力引擎", "腾讯广告", "小红书聚光", "Meta", "TikTok Ads", "TikTok"], 9), platform);
  if (creative_platform) {
    if (ctr_early.$tag === 1) {
      const _Some = ctr_early;
      const _early = _Some._0;
      if (ctr_late.$tag === 1) {
        const _Some$2 = ctr_late;
        const _late = _Some$2._0;
        if (_early > 0 && _late <= _early * 0.7) {
          let subject;
          switch (platform) {
            case "巨量千川": {
              subject = "短视频/直播素材衰退预警";
              break;
            }
            case "小红书聚光": {
              subject = "笔记衰退预警";
              break;
            }
            case "磁力引擎": {
              subject = "直播素材衰退预警";
              break;
            }
            default: {
              subject = "衰退预警";
            }
          }
          _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(flags, `${subject}：点击率从 ${_M0FP2161476577143_2dalt16admetric_2dguard13percent__text(new _M0DTPC16option6OptionGdE4Some(_early))} 掉到 ${_M0FP2161476577143_2dalt16admetric_2dguard13percent__text(new _M0DTPC16option6OptionGdE4Some(_late))}，建议结合频次与受众重叠确认后，再考虑换新或降预算`);
        }
      }
    }
    const is_tiktok = platform === "TikTok Ads" || platform === "TikTok";
    let has_6s;
    let _p;
    _L: {
      _L$2: {
        const _p$2 = mine.len;
        const _p$3 = mine.buf;
        let _tmp = 0;
        while (true) {
          const _p$4 = _tmp;
          if (_p$4 < _p$2) {
            const _p$5 = _p$3[_p$4];
            if (_p$5.video_6s > 0) {
              _p = true;
              break _L$2;
            }
            _tmp = _p$4 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        has_6s = false;
        break _L;
      }
      has_6s = _p;
    }
    let has_2s;
    let _p$2;
    _L$2: {
      _L$3: {
        const _p$3 = mine.len;
        const _p$4 = mine.buf;
        let _tmp = 0;
        while (true) {
          const _p$5 = _tmp;
          if (_p$5 < _p$3) {
            const _p$6 = _p$4[_p$5];
            if (_p$6.video_2s > 0) {
              _p$2 = true;
              break _L$3;
            }
            _tmp = _p$5 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        has_2s = false;
        break _L$2;
      }
      has_2s = _p$2;
    }
    let hook_label;
    let hook_num;
    _L$3: {
      if (is_tiktok) {
        if (has_6s) {
          hook_label = "6秒播放率";
          hook_num = (r) => r.video_6s;
          break _L$3;
        } else {
          if (has_2s) {
            hook_label = "2秒播放率";
            hook_num = (r) => r.video_2s;
            break _L$3;
          } else {
            hook_label = "";
            hook_num = (r) => 0;
            break _L$3;
          }
        }
      } else {
        hook_label = "3秒播放率";
        hook_num = (r) => r.video_3s;
        break _L$3;
      }
    }
    const _p$3 = "";
    if (!(hook_label === _p$3)) {
      const _bind = _M0FP2161476577143_2dalt16admetric_2dguard13ratio__halves(mine, hook_num, (r) => r.video_views, 1000, 50);
      const _hook_early = _bind._0;
      const _hook_late = _bind._1;
      if (_hook_early.$tag === 1) {
        const _Some = _hook_early;
        const _early = _Some._0;
        if (_hook_late.$tag === 1) {
          const _Some$2 = _hook_late;
          const _late = _Some$2._0;
          if (_early > 0 && _late <= _early * 0.7) {
            _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(flags, `开头衰退：${hook_label}从 ${_M0FP2161476577143_2dalt16admetric_2dguard13percent__text(new _M0DTPC16option6OptionGdE4Some(_early))} 掉到 ${_M0FP2161476577143_2dalt16admetric_2dguard13percent__text(new _M0DTPC16option6OptionGdE4Some(_late))}，建议先换素材开头再观察`);
          }
        }
      }
    }
  }
  const deals = orders > 0 ? orders : conversions;
  _L: {
    _L$2: {
      _L$3: {
        _L$4: {
          switch (platform) {
            case "巨量千川": {
              if (spend > 0 && (deals === 0 && (has_orders || has_conversions))) {
                _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(flags, `花钱无成交：已花费 ${_M0FP2161476577143_2dalt16admetric_2dguard13format__fixed(spend, 2)}，成交订单为 0，先查直播间/商品承接`);
              }
              break;
            }
            case "磁力引擎": {
              if (video_views >= 1000 && deals === 0) {
                _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(flags, `有人看没转化：直播观看 ${_M0FP2161476577143_2dalt16admetric_2dguard14format__number(video_views)}，转化/成交为 0，先查直播间承接`);
              }
              break;
            }
            case "小红书聚光": {
              if (spend > 0 && interactions + favorites === 0) {
                _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(flags, `花钱无互动收藏：已花费 ${_M0FP2161476577143_2dalt16admetric_2dguard13format__fixed(spend, 2)}，互动和收藏都是 0，笔记种草没起来`);
              }
              if (interactions > 0 && (conversions === 0 && has_conversions)) {
                _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(flags, `有互动无种草转化：互动 ${_M0FP2161476577143_2dalt16admetric_2dguard14format__number(interactions)}、收藏 ${_M0FP2161476577143_2dalt16admetric_2dguard14format__number(favorites)}，转化仍为 0`);
              }
              break;
            }
            case "百度营销": {
              break _L$4;
            }
            case "Google Ads": {
              break _L$4;
            }
            case "Google": {
              break _L$4;
            }
            case "淘宝万相台": {
              break _L$2;
            }
            case "京东京准通": {
              break _L$2;
            }
            case "拼多多": {
              break _L$2;
            }
            case "Shopee Ads": {
              break _L$2;
            }
            case "Lazada Sponsored": {
              break _L$2;
            }
            case "Meta": {
              if (add_to_cart > 0 && checkouts === 0) {
                _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(flags, `事件漏斗提示（事件计数，未必同一批用户）：加购事件 ${_M0FP2161476577143_2dalt16admetric_2dguard14format__number(add_to_cart)}，发起结账事件为 0，先核对结账事件回传与承接`);
              }
              if (checkouts > 0 && deals === 0) {
                _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(flags, `事件漏斗提示（事件计数，未必同一批用户）：发起结账事件 ${_M0FP2161476577143_2dalt16admetric_2dguard14format__number(checkouts)}，购买事件为 0，先查支付、运费与购买事件回传`);
              }
              if (spend > 0 && (has_revenue && revenue === 0)) {
                _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(flags, `花钱无收入：已花费 ${_M0FP2161476577143_2dalt16admetric_2dguard13format__fixed(spend, 2)}，购买收入为 0`);
              }
              break;
            }
            case "Amazon Ads": {
              if (spend > 0 && (revenue === 0 && has_revenue)) {
                _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(flags, `花钱无广告销售：已花费 ${_M0FP2161476577143_2dalt16admetric_2dguard13format__fixed(spend, 2)}，广告销售额为 0`);
              }
              if (revenue > 0 && spend / revenue > 0.5) {
                _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(flags, `ACOS 高于 50% 参考线： ${_M0FP2161476577143_2dalt16admetric_2dguard13percent__text(new _M0DTPC16option6OptionGdE4Some(spend / revenue))}，订单 ${_M0FP2161476577143_2dalt16admetric_2dguard14format__number(orders)}；是否偏高需结合类目毛利判断，再考虑降竞价或优化关键词`);
              }
              break;
            }
            case "Shopify": {
              if (impressions >= 1000 && orders === 0) {
                _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(flags, `有访问无订单：访问 ${_M0FP2161476577143_2dalt16admetric_2dguard14format__number(impressions)}，订单为 0，先查结账环节`);
              }
              break;
            }
            default: {
              if (spend > 0 && (has_revenue && revenue === 0)) {
                _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(flags, `花钱无收入：已花费 ${_M0FP2161476577143_2dalt16admetric_2dguard13format__fixed(spend, 2)}，收入为 0`);
              }
              if (spend > 0 && (has_conversions && conversions === 0)) {
                _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(flags, `花钱无加购/转化：已花费 ${_M0FP2161476577143_2dalt16admetric_2dguard13format__fixed(spend, 2)}，加购/转化 为 0`);
              }
            }
          }
          break _L$3;
        }
        if (spend > 0 && (conversions === 0 && has_conversions)) {
          _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(flags, `贵词无转化（观察期累计）：已花费 ${_M0FP2161476577143_2dalt16admetric_2dguard13format__fixed(spend, 2)}，转化仍为 0；考虑转化延迟后，再结合搜索词相关性降价或收紧匹配`);
        }
      }
      break _L;
    }
    if (spend > 0 && (deals === 0 && (has_orders || has_conversions))) {
      _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(flags, `花钱无成交：已花费 ${_M0FP2161476577143_2dalt16admetric_2dguard13format__fixed(spend, 2)}，成交/订单为 0`);
    }
    if (add_to_cart + favorites > 0 && deals === 0) {
      _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(flags, `加购收藏没转成交：加购 ${_M0FP2161476577143_2dalt16admetric_2dguard14format__number(add_to_cart)}、收藏 ${_M0FP2161476577143_2dalt16admetric_2dguard14format__number(favorites)}，成交仍为 0，先查价格与详情页`);
    }
  }
  const target_conv = conversions > 0 ? conversions : orders;
  if (target_cpa > 0 && (target_conv >= 10 && spend > 0)) {
    const cpa = spend / target_conv;
    if (cpa > target_cpa * 1.5) {
      _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(flags, `高于目标CPA：实际 ${_M0FP2161476577143_2dalt16admetric_2dguard13format__fixed(cpa, 2)}，是目标 ${_M0FP2161476577143_2dalt16admetric_2dguard13format__fixed(target_cpa, 2)} 的 ${_M0FP2161476577143_2dalt16admetric_2dguard13format__fixed(cpa / target_cpa, 1)} 倍`);
    }
  }
  if (target_roas > 0 && (spend > 0 && has_revenue)) {
    const roas = revenue / spend;
    if (roas < target_roas) {
      _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(flags, `低于目标ROAS：实际 ${_M0FP2161476577143_2dalt16admetric_2dguard13format__fixed(roas, 2)}，目标 ${_M0FP2161476577143_2dalt16admetric_2dguard13format__fixed(target_roas, 2)}`);
    }
  }
  return flags;
}
function _M0FP2161476577143_2dalt16admetric_2dguard8rank__of(entries, entry, pick, higher_better) {
  const mine = pick(_M0FP2161476577143_2dalt16admetric_2dguard14entry__metrics(entry));
  let rank = 1;
  const _bind = entries.len;
  const _bind$2 = entries.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const other = _bind$2[_];
      const _p = other.group;
      const _p$2 = entry.group;
      if (!(_p === _p$2)) {
        const _bind$3 = pick(_M0FP2161476577143_2dalt16admetric_2dguard14entry__metrics(other));
        if (mine.$tag === 1) {
          const _Some = mine;
          const _a = _Some._0;
          if (_bind$3.$tag === 1) {
            const _Some$2 = _bind$3;
            const _b = _Some$2._0;
            if (higher_better && _b > _a || !higher_better && _b < _a) {
              rank = rank + 1 | 0;
            }
          }
        } else {
          if (_bind$3.$tag === 1) {
            rank = rank + 1 | 0;
          }
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return rank;
}
function _M0FP2161476577143_2dalt16admetric_2dguard14build__ranking(rows, target_cpa, target_roas) {
  const entries = new _M0TPB5ArrayGRP2161476577143_2dalt16admetric_2dguard9RankEntryE([], 0);
  const _bind = _M0FP2161476577143_2dalt16admetric_2dguard12group__names(rows);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const name = _bind$3[_];
      const mine = _M0FP2161476577143_2dalt16admetric_2dguard8rows__of(rows, name);
      let impressions = 0;
      let clicks = 0;
      let spend = 0;
      let revenue = 0;
      let conversions = 0;
      let orders = 0;
      let add_to_cart = 0;
      let favorites = 0;
      let interactions = 0;
      let video_views = 0;
      let video_3s = 0;
      let video_complete = 0;
      let checkouts = 0;
      let video_2s = 0;
      let video_6s = 0;
      let has_revenue = false;
      let has_conversions = false;
      let has_orders = false;
      const _bind$4 = mine.len;
      const _bind$5 = mine.buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$4) {
          const row = _bind$5[_$2];
          impressions = impressions + row.impressions;
          clicks = clicks + row.clicks;
          spend = spend + row.spend;
          revenue = revenue + row.revenue;
          conversions = conversions + row.conversions;
          orders = orders + row.orders;
          add_to_cart = add_to_cart + row.add_to_cart;
          favorites = favorites + row.favorites;
          interactions = interactions + row.interactions;
          video_views = video_views + row.video_views;
          video_3s = video_3s + row.video_3s;
          video_complete = video_complete + row.video_complete;
          checkouts = checkouts + row.checkouts;
          video_2s = video_2s + row.video_2s;
          video_6s = video_6s + row.video_6s;
          has_revenue = has_revenue || row.has_revenue;
          has_conversions = has_conversions || row.has_conversions;
          has_orders = has_orders || row.has_orders;
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (0 >= mine.len) {
        $panic();
      }
      const first = mine.buf[0];
      const _bind$6 = _M0FP2161476577143_2dalt16admetric_2dguard11ctr__halves(mine);
      const _ctr_early = _bind$6._0;
      const _ctr_late = _bind$6._1;
      const entry = new _M0TP2161476577143_2dalt16admetric_2dguard9RankEntry(name, first.platform, first.currency, first.category, impressions, clicks, spend, revenue, conversions, orders, add_to_cart, favorites, interactions, video_views, video_3s, video_complete, checkouts, video_2s, video_6s, has_revenue, has_conversions, has_orders, 0, 0, 0, _ctr_early, _ctr_late, _M0FP2161476577143_2dalt16admetric_2dguard15platform__flags(first.platform, mine, impressions, clicks, spend, revenue, conversions, orders, add_to_cart, favorites, interactions, video_views, checkouts, has_revenue, has_conversions, has_orders, _ctr_early, _ctr_late, target_cpa, target_roas));
      _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(entries, entry);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const peer_values = new _M0TPB5ArrayGdE([], 0);
  const _bind$4 = entries.len;
  const _bind$5 = entries.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const other = _bind$5[_];
      if (other.impressions >= 1000 && other.clicks >= 20) {
        const _bind$6 = _M0FP2161476577143_2dalt16admetric_2dguard13focus__metric(other)._1;
        if (_bind$6.$tag === 1) {
          const _Some = _bind$6;
          const _v = _Some._0;
          _M0MPC15array5Array4pushGdE(peer_values, _v);
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let pi = 1;
  while (true) {
    if (pi < peer_values.len) {
      let pj = pi;
      while (true) {
        let _tmp$3;
        if (pj > 0) {
          const _bind$6 = pj;
          if (_bind$6 < 0 || _bind$6 >= peer_values.len) {
            $panic();
          }
          const _tmp$4 = peer_values.buf[_bind$6];
          const _bind$7 = pj - 1 | 0;
          if (_bind$7 < 0 || _bind$7 >= peer_values.len) {
            $panic();
          }
          _tmp$3 = _tmp$4 < peer_values.buf[_bind$7];
        } else {
          _tmp$3 = false;
        }
        if (_tmp$3) {
          const _bind$6 = pj;
          if (_bind$6 < 0 || _bind$6 >= peer_values.len) {
            $panic();
          }
          const tmp = peer_values.buf[_bind$6];
          const _bind$7 = pj;
          const _bind$8 = pj - 1 | 0;
          if (_bind$8 < 0 || _bind$8 >= peer_values.len) {
            $panic();
          }
          const _bind$9 = peer_values.buf[_bind$8];
          if (_bind$7 < 0 || _bind$7 >= peer_values.len) {
            $panic();
          }
          peer_values.buf[_bind$7] = _bind$9;
          const _bind$10 = pj - 1 | 0;
          if (_bind$10 < 0 || _bind$10 >= peer_values.len) {
            $panic();
          }
          peer_values.buf[_bind$10] = tmp;
          pj = pj - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      pi = pi + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let peer_median;
  if (peer_values.len >= 3) {
    const _bind$6 = peer_values.len / 2 | 0;
    if (_bind$6 < 0 || _bind$6 >= peer_values.len) {
      $panic();
    }
    peer_median = new _M0DTPC16option6OptionGdE4Some(peer_values.buf[_bind$6]);
  } else {
    peer_median = _M0DTPC16option6OptionGdE4None__;
  }
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRP2161476577143_2dalt16admetric_2dguard9RankEntryE(entries.len);
  const _p$2 = entries.len;
  const _p$3 = entries.buf;
  let _tmp$3 = 0;
  while (true) {
    const _p$4 = _tmp$3;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0FP2161476577143_2dalt16admetric_2dguard13focus__metric(_p$5);
      const _p$7 = _p$6._1;
      const _p$8 = _p$6._2;
      const _p$9 = _M0MPC15array5Array4copyGsE(_p$5.flags);
      if (_p$7.$tag === 1) {
        const _p$10 = _p$7;
        const _p$11 = _p$10._0;
        if (peer_median.$tag === 1) {
          const _p$12 = peer_median;
          const _p$13 = _p$12._0;
          if (_p$8 && (_p$5.impressions >= 1000 && (_p$5.clicks >= 20 && (_p$13 > 0 && _p$11 < _p$13 * 0.5)))) {
            _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(_p$9, `低于同平台典型水平：${_M0FP2161476577143_2dalt16admetric_2dguard11focus__text(_p$5)}，不到同平台中位数的一半`);
          }
        }
      }
      const _p$10 = new _M0TP2161476577143_2dalt16admetric_2dguard9RankEntry(_p$5.group, _p$5.platform, _p$5.currency, _p$5.category, _p$5.impressions, _p$5.clicks, _p$5.spend, _p$5.revenue, _p$5.conversions, _p$5.orders, _p$5.add_to_cart, _p$5.favorites, _p$5.interactions, _p$5.video_views, _p$5.video_3s, _p$5.video_complete, _p$5.checkouts, _p$5.video_2s, _p$5.video_6s, _p$5.has_revenue, _p$5.has_conversions, _p$5.has_orders, _p$5.rank_ctr, _p$5.rank_cpc, _p$5.rank_roas, _p$5.ctr_early, _p$5.ctr_late, _p$9);
      _p.buf[_p$4] = _p$10;
      _tmp$3 = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const with_peer = _p;
  const _p$4 = _M0MPC15array5Array20unsafe__make__uninitGRP2161476577143_2dalt16admetric_2dguard9RankEntryE(with_peer.len);
  const _p$5 = with_peer.len;
  const _p$6 = with_peer.buf;
  let _tmp$4 = 0;
  while (true) {
    const _p$7 = _tmp$4;
    if (_p$7 < _p$5) {
      const _p$8 = _p$6[_p$7];
      const _p$9 = new _M0TP2161476577143_2dalt16admetric_2dguard9RankEntry(_p$8.group, _p$8.platform, _p$8.currency, _p$8.category, _p$8.impressions, _p$8.clicks, _p$8.spend, _p$8.revenue, _p$8.conversions, _p$8.orders, _p$8.add_to_cart, _p$8.favorites, _p$8.interactions, _p$8.video_views, _p$8.video_3s, _p$8.video_complete, _p$8.checkouts, _p$8.video_2s, _p$8.video_6s, _p$8.has_revenue, _p$8.has_conversions, _p$8.has_orders, _M0FP2161476577143_2dalt16admetric_2dguard8rank__of(with_peer, _p$8, (_p$10) => _p$10.ctr, true), _M0FP2161476577143_2dalt16admetric_2dguard8rank__of(with_peer, _p$8, (_p$10) => _p$10.cpc, false), _M0FP2161476577143_2dalt16admetric_2dguard8rank__of(with_peer, _p$8, (_p$10) => _p$10.roas, true), _p$8.ctr_early, _p$8.ctr_late, _p$8.flags);
      _p$4.buf[_p$7] = _p$9;
      _tmp$4 = _p$7 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const ranked = _p$4;
  let i = 1;
  while (true) {
    if (i < ranked.len) {
      let j = i;
      while (true) {
        let _tmp$5;
        if (j > 0) {
          const _bind$6 = j;
          if (_bind$6 < 0 || _bind$6 >= ranked.len) {
            $panic();
          }
          const _tmp$6 = ranked.buf[_bind$6];
          const _bind$7 = j - 1 | 0;
          if (_bind$7 < 0 || _bind$7 >= ranked.len) {
            $panic();
          }
          _tmp$5 = _M0FP2161476577143_2dalt16admetric_2dguard13entry__before(_tmp$6, ranked.buf[_bind$7]);
        } else {
          _tmp$5 = false;
        }
        if (_tmp$5) {
          const _bind$6 = j;
          if (_bind$6 < 0 || _bind$6 >= ranked.len) {
            $panic();
          }
          const tmp = ranked.buf[_bind$6];
          const _bind$7 = j;
          const _bind$8 = j - 1 | 0;
          if (_bind$8 < 0 || _bind$8 >= ranked.len) {
            $panic();
          }
          const _bind$9 = ranked.buf[_bind$8];
          if (_bind$7 < 0 || _bind$7 >= ranked.len) {
            $panic();
          }
          ranked.buf[_bind$7] = _bind$9;
          const _bind$10 = j - 1 | 0;
          if (_bind$10 < 0 || _bind$10 >= ranked.len) {
            $panic();
          }
          ranked.buf[_bind$10] = tmp;
          j = j - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return ranked;
}
function _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN3hasS1684(keys, name) {
  return _M0MPC15array5Array8containsGsE(keys, _M0FP2161476577143_2dalt16admetric_2dguard11header__key(name));
}
function _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN8has__anyS1685(keys, names) {
  const _p = names.len;
  const _p$2 = names.buf;
  let _tmp = 0;
  while (true) {
    const _p$3 = _tmp;
    if (_p$3 < _p) {
      const _p$4 = _p$2[_p$3];
      if (_M0MPC15array5Array8containsGsE(keys, _M0FP2161476577143_2dalt16admetric_2dguard11header__key(_p$4))) {
        return true;
      }
      _tmp = _p$3 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP2161476577143_2dalt16admetric_2dguard16detect__platform(input) {
  const rows = _M0FP2161476577143_2dalt16admetric_2dguard10parse__csv(input);
  if (rows.len === 0) {
    return "";
  }
  if (0 >= rows.len) {
    $panic();
  }
  const _p = rows.buf[0];
  const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGRP2161476577143_2dalt16admetric_2dguard9RankEntryE(_p.len);
  const _p$3 = _p.len;
  const _p$4 = _p.buf;
  let _tmp = 0;
  while (true) {
    const _p$5 = _tmp;
    if (_p$5 < _p$3) {
      const _p$6 = _p$4[_p$5];
      const _p$7 = _M0FP2161476577143_2dalt16admetric_2dguard11header__key(_p$6);
      _p$2.buf[_p$5] = _p$7;
      _tmp = _p$5 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const keys = _p$2;
  return _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN8has__anyS1685(keys, new _M0TPB5ArrayGsE(["total sales", "online store sessions", "average order value"], 3)) && _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN8has__anyS1685(keys, new _M0TPB5ArrayGsE(["sessions", "online store sessions", "orders", "total sales"], 4)) ? "Shopify" : _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN8has__anyS1685(keys, new _M0TPB5ArrayGsE(["total advertising cost of sales", "acos", "7 day total sales", "7 day total orders"], 4)) ? "Amazon Ads" : _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN3hasS1684(keys, "gmv") && _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN8has__anyS1685(keys, new _M0TPB5ArrayGsE(["expense", "ad name", "product ads", "orders"], 4)) ? "Shopee Ads" : _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN8has__anyS1685(keys, new _M0TPB5ArrayGsE(["lazada", "sponsored discovery", "sponsored campaign"], 3)) ? "Lazada Sponsored" : _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN8has__anyS1685(keys, new _M0TPB5ArrayGsE(["amount spent", "link clicks", "ad set name", "reporting starts"], 4)) ? "Meta" : _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN8has__anyS1685(keys, new _M0TPB5ArrayGsE(["支付roi", "成交roi", "直播间名称", "千川"], 4)) || _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN3hasS1684(keys, "商品点击次数") && _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN8has__anyS1685(keys, new _M0TPB5ArrayGsE(["成交订单数", "成交金额"], 2)) ? "巨量千川" : _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN8has__anyS1685(keys, new _M0TPB5ArrayGsE(["封面点击量", "封面曝光量", "磁力", "快手"], 4)) || _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN8has__anyS1685(keys, new _M0TPB5ArrayGsE(["直播观看人数", "直播间观看人数"], 2)) && _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN3hasS1684(keys, "曝光量") ? "磁力引擎" : _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN8has__anyS1685(keys, new _M0TPB5ArrayGsE(["千次曝光价格", "腾讯广告", "朋友圈"], 3)) ? "腾讯广告" : _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN8has__anyS1685(keys, new _M0TPB5ArrayGsE(["私信开口数", "笔记点击量", "聚光", "小红书"], 4)) || _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN3hasS1684(keys, "互动量") && _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN3hasS1684(keys, "展现量") ? "小红书聚光" : _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN8has__anyS1685(keys, new _M0TPB5ArrayGsE(["收藏宝贝数", "宝贝名称", "万相台"], 3)) ? "淘宝万相台" : _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN8has__anyS1685(keys, new _M0TPB5ArrayGsE(["成交订单量", "投产比", "京准通"], 3)) ? "京东京准通" : _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN8has__anyS1685(keys, new _M0TPB5ArrayGsE(["拼多多", "多多搜索"], 2)) || _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN3hasS1684(keys, "平均点击花费") && _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN3hasS1684(keys, "交易额") ? "拼多多" : _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN8has__anyS1685(keys, new _M0TPB5ArrayGsE(["百度", "推广单元"], 2)) || _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN8has__anyS1685(keys, new _M0TPB5ArrayGsE(["关键词", "搜索词"], 2)) && (_M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN3hasS1684(keys, "展现量") && _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN3hasS1684(keys, "消费")) ? "百度营销" : _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN8has__anyS1685(keys, new _M0TPB5ArrayGsE(["展示数", "点击数", "巨量引擎"], 3)) || _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN8has__anyS1685(keys, new _M0TPB5ArrayGsE(["3秒播放量", "3s播放量"], 2)) && _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN8has__anyS1685(keys, new _M0TPB5ArrayGsE(["转化数", "消耗"], 2)) ? "巨量引擎" : _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN8has__anyS1685(keys, new _M0TPB5ArrayGsE(["video views", "cost per result", "6-second video views"], 3)) && _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN8has__anyS1685(keys, new _M0TPB5ArrayGsE(["cost", "campaign name"], 2)) ? "TikTok Ads" : _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN3hasS1684(keys, "广告计划名称") && (_M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN3hasS1684(keys, "消耗金额") && (_M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN3hasS1684(keys, "展示次数") && _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN3hasS1684(keys, "点击次数"))) ? "TikTok" : _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN3hasS1684(keys, "cost") && _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN8has__anyS1685(keys, new _M0TPB5ArrayGsE(["impr", "ad group", "conv value", "conversions value", "keyword", "search term"], 6)) ? "Google" : _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN3hasS1684(keys, "曝光量") && (_M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN3hasS1684(keys, "平均点击价格") && _M0FP2161476577143_2dalt16admetric_2dguard16detect__platformN3hasS1684(keys, "转化量")) ? "腾讯广告" : "";
}
function _M0FP2161476577143_2dalt16admetric_2dguard11csv__escape(s) {
  const _p = _M0MPC16string6String9to__array(s);
  let needs_quotes;
  let _p$2;
  _L: {
    _L$2: {
      const _p$3 = _p.len;
      const _p$4 = _p.buf;
      let _tmp = 0;
      while (true) {
        const _p$5 = _tmp;
        if (_p$5 < _p$3) {
          const _p$6 = _p$4[_p$5];
          if (_p$6 === 44 || (_p$6 === 34 || (_p$6 === 10 || _p$6 === 13))) {
            _p$2 = true;
            break _L$2;
          }
          _tmp = _p$5 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      needs_quotes = false;
      break _L;
    }
    needs_quotes = _p$2;
  }
  if (!needs_quotes) {
    return s;
  }
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(out, 34);
  const _bind = _M0MPC16string6String9to__array(s);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const c = _bind$3[_];
      if (c === 34) {
        const _p$3 = "\"\"";
        out.val = `${out.val}${_p$3}`;
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(out, c);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(out, 34);
  return out.val;
}
function _M0FP2161476577143_2dalt16admetric_2dguard10join__text(parts, sep) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let first = true;
  const _bind = parts.len;
  const _bind$2 = parts.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const part = _bind$2[_];
      if (!first) {
        out.val = `${out.val}${sep}`;
      }
      first = false;
      out.val = `${out.val}${part}`;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP2161476577143_2dalt16admetric_2dguard16detect__currency(input, platform) {
  const rows = _M0FP2161476577143_2dalt16admetric_2dguard10parse__csv(input);
  if (rows.len > 0) {
    if (0 >= rows.len) {
      $panic();
    }
    const joined = _M0FP2161476577143_2dalt16admetric_2dguard10join__text(rows.buf[0], " ");
    const key = _M0FP2161476577143_2dalt16admetric_2dguard11header__key(joined);
    if (_M0MPC16string6String8contains(key, _M0FP2161476577143_2dalt16admetric_2dguard16detect__currencyN6recordS1714) || (_M0MPC16string6String8contains(joined, _M0FP2161476577143_2dalt16admetric_2dguard16detect__currencyN6recordS1715) || _M0MPC16string6String8contains(joined, _M0FP2161476577143_2dalt16admetric_2dguard16detect__currencyN6recordS1716))) {
      return "USD";
    }
    if (_M0MPC16string6String8contains(key, _M0FP2161476577143_2dalt16admetric_2dguard16detect__currencyN6recordS1717) || (_M0MPC16string6String8contains(key, _M0FP2161476577143_2dalt16admetric_2dguard16detect__currencyN6recordS1718) || (_M0MPC16string6String8contains(joined, _M0FP2161476577143_2dalt16admetric_2dguard16detect__currencyN6recordS1719) || (_M0MPC16string6String8contains(joined, _M0FP2161476577143_2dalt16admetric_2dguard16detect__currencyN6recordS1720) || (_M0MPC16string6String8contains(joined, _M0FP2161476577143_2dalt16admetric_2dguard16detect__currencyN6recordS1721) || (_M0MPC16string6String8contains(joined, _M0FP2161476577143_2dalt16admetric_2dguard16detect__currencyN6recordS1722) || _M0MPC16string6String8contains(joined, _M0FP2161476577143_2dalt16admetric_2dguard16detect__currencyN6recordS1723))))))) {
      return "CNY";
    }
  }
  return _M0FP2161476577143_2dalt16admetric_2dguard17platform__profile(platform).currency;
}
function _M0FP2161476577143_2dalt16admetric_2dguard14join__csv__row(fields) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let first = true;
  const _bind = fields.len;
  const _bind$2 = fields.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const field = _bind$2[_];
      if (!first) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
      }
      first = false;
      const _p = _M0FP2161476577143_2dalt16admetric_2dguard11csv__escape(field);
      out.val = `${out.val}${_p}`;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP2161476577143_2dalt16admetric_2dguard15normalize__dateN9month__ofS1737(months, s) {
  const key = _M0FP2161476577143_2dalt16admetric_2dguard11header__key(s);
  let i = 0;
  while (true) {
    if (i < months.len) {
      let _tmp;
      if (key.length >= 3) {
        const _tmp$2 = _M0MPC16string6String17substring_2einner(key, 0, _M0FP2161476577143_2dalt16admetric_2dguard15normalize__dateN6constrS1748);
        const _bind = i;
        if (_bind < 0 || _bind >= months.len) {
          $panic();
        }
        _tmp = _tmp$2 === months.buf[_bind];
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return i + 1 | 0;
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return 0;
}
function _M0FP2161476577143_2dalt16admetric_2dguard15normalize__date(text) {
  const raw = _M0FP2161476577143_2dalt16admetric_2dguard11trim__field(text);
  const _bind = _M0FP2161476577143_2dalt16admetric_2dguard11split__char(raw, 32);
  if (0 >= _bind.len) {
    $panic();
  }
  const first_token = _bind.buf[0];
  const no_time = _M0MPC16string6String8contains(first_token, _M0FP2161476577143_2dalt16admetric_2dguard15normalize__dateN6recordS1738) || _M0MPC16string6String8contains(first_token, _M0FP2161476577143_2dalt16admetric_2dguard15normalize__dateN6recordS1739) ? first_token : raw;
  const t = _M0MPC16string6String7replace(_M0MPC16string6String7replace(_M0MPC16string6String7replace(no_time, _M0FP2161476577143_2dalt16admetric_2dguard15normalize__dateN6recordS1740, _M0FP2161476577143_2dalt16admetric_2dguard15normalize__dateN6recordS1741), _M0FP2161476577143_2dalt16admetric_2dguard15normalize__dateN6recordS1742, _M0FP2161476577143_2dalt16admetric_2dguard15normalize__dateN6recordS1743), _M0FP2161476577143_2dalt16admetric_2dguard15normalize__dateN6recordS1744, _M0FP2161476577143_2dalt16admetric_2dguard15normalize__dateN6recordS1745);
  const dash = _M0FP2161476577143_2dalt16admetric_2dguard11split__char(t, 45);
  if (dash.len === 3) {
    if (0 >= dash.len) {
      $panic();
    }
    const _bind$2 = _M0FP2161476577143_2dalt16admetric_2dguard11parse__uint(dash.buf[0]);
    if (1 >= dash.len) {
      $panic();
    }
    const _bind$3 = _M0FP2161476577143_2dalt16admetric_2dguard11parse__uint(dash.buf[1]);
    if (2 >= dash.len) {
      $panic();
    }
    const _bind$4 = _M0FP2161476577143_2dalt16admetric_2dguard11parse__uint(dash.buf[2]);
    if (_bind$2 === undefined) {
    } else {
      const _Some = _bind$2;
      const _y = _Some;
      if (_bind$3 === undefined) {
      } else {
        const _Some$2 = _bind$3;
        const _m = _Some$2;
        if (_bind$4 === undefined) {
        } else {
          const _Some$3 = _bind$4;
          const _d = _Some$3;
          if (_y > 31) {
            return `${_M0MPC13int3Int18to__string_2einner(_y, 10)}-${_M0FP2161476577143_2dalt16admetric_2dguard4pad2(_m)}-${_M0FP2161476577143_2dalt16admetric_2dguard4pad2(_d)}`;
          }
        }
      }
    }
  }
  const slash = _M0FP2161476577143_2dalt16admetric_2dguard11split__char(t, 47);
  if (slash.len === 3) {
    if (0 >= slash.len) {
      $panic();
    }
    const _bind$2 = _M0FP2161476577143_2dalt16admetric_2dguard11parse__uint(slash.buf[0]);
    if (1 >= slash.len) {
      $panic();
    }
    const _bind$3 = _M0FP2161476577143_2dalt16admetric_2dguard11parse__uint(slash.buf[1]);
    if (2 >= slash.len) {
      $panic();
    }
    const _bind$4 = _M0FP2161476577143_2dalt16admetric_2dguard11parse__uint(slash.buf[2]);
    if (_bind$2 === undefined) {
    } else {
      const _Some = _bind$2;
      const _y = _Some;
      if (_bind$3 === undefined) {
      } else {
        const _Some$2 = _bind$3;
        const _m = _Some$2;
        if (_bind$4 === undefined) {
        } else {
          const _Some$3 = _bind$4;
          const _d = _Some$3;
          if (_y > 31) {
            return `${_M0MPC13int3Int18to__string_2einner(_y, 10)}-${_M0FP2161476577143_2dalt16admetric_2dguard4pad2(_m)}-${_M0FP2161476577143_2dalt16admetric_2dguard4pad2(_d)}`;
          }
        }
      }
    }
  }
  const cleaned = _M0MPC16string6String7replace(t, _M0FP2161476577143_2dalt16admetric_2dguard15normalize__dateN6recordS1746, _M0FP2161476577143_2dalt16admetric_2dguard15normalize__dateN6recordS1747);
  const _p = _M0FP2161476577143_2dalt16admetric_2dguard11split__char(cleaned, 32);
  const _p$2 = new _M0TPB5ArrayGsE([], 0);
  const _p$3 = _p.len;
  const _p$4 = _p.buf;
  let parts;
  let _tmp = 0;
  while (true) {
    const _p$5 = _tmp;
    if (_p$5 < _p$3) {
      const _p$6 = _p$4[_p$5];
      const _p$7 = "";
      if (!(_p$6 === _p$7)) {
        _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(_p$2, _p$6);
      }
      _tmp = _p$5 + 1 | 0;
      continue;
    } else {
      parts = _p$2;
      break;
    }
  }
  if (parts.len === 3) {
    const months = new _M0TPB5ArrayGsE(["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"], 12);
    if (0 >= parts.len) {
      $panic();
    }
    const m0 = _M0FP2161476577143_2dalt16admetric_2dguard15normalize__dateN9month__ofS1737(months, parts.buf[0]);
    if (1 >= parts.len) {
      $panic();
    }
    const m1 = _M0FP2161476577143_2dalt16admetric_2dguard15normalize__dateN9month__ofS1737(months, parts.buf[1]);
    if (m0 > 0) {
      if (1 >= parts.len) {
        $panic();
      }
      const _bind$2 = _M0FP2161476577143_2dalt16admetric_2dguard11parse__uint(parts.buf[1]);
      if (2 >= parts.len) {
        $panic();
      }
      const _bind$3 = _M0FP2161476577143_2dalt16admetric_2dguard11parse__uint(parts.buf[2]);
      if (_bind$2 === undefined) {
      } else {
        const _Some = _bind$2;
        const _d = _Some;
        if (_bind$3 === undefined) {
        } else {
          const _Some$2 = _bind$3;
          const _y = _Some$2;
          return `${_M0MPC13int3Int18to__string_2einner(_y, 10)}-${_M0FP2161476577143_2dalt16admetric_2dguard4pad2(m0)}-${_M0FP2161476577143_2dalt16admetric_2dguard4pad2(_d)}`;
        }
      }
    }
    if (m1 > 0) {
      if (0 >= parts.len) {
        $panic();
      }
      const _bind$2 = _M0FP2161476577143_2dalt16admetric_2dguard11parse__uint(parts.buf[0]);
      if (2 >= parts.len) {
        $panic();
      }
      const _bind$3 = _M0FP2161476577143_2dalt16admetric_2dguard11parse__uint(parts.buf[2]);
      if (_bind$2 === undefined) {
      } else {
        const _Some = _bind$2;
        const _d = _Some;
        if (_bind$3 === undefined) {
        } else {
          const _Some$2 = _bind$3;
          const _y = _Some$2;
          return `${_M0MPC13int3Int18to__string_2einner(_y, 10)}-${_M0FP2161476577143_2dalt16admetric_2dguard4pad2(m1)}-${_M0FP2161476577143_2dalt16admetric_2dguard4pad2(_d)}`;
        }
      }
    }
  }
  return t;
}
function _M0FP2161476577143_2dalt16admetric_2dguard18normalize__csv__as(input, platform, prefix_platform) {
  const rows = _M0FP2161476577143_2dalt16admetric_2dguard10parse__csv(input);
  if (rows.len === 0) {
    return input;
  }
  if (0 >= rows.len) {
    $panic();
  }
  const headers = rows.buf[0];
  const date_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "date");
  const campaign_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "campaign");
  const impressions_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "impressions");
  const clicks_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "clicks");
  const spend_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "spend");
  if (date_col < 0 || impressions_col < 0) {
    return input;
  }
  const orders_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "orders");
  const revenue_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "revenue");
  const conversions_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "conversions");
  const extra_fields = new _M0TPB5ArrayGsE(["add_to_cart", "favorites", "interactions", "video_views", "video_3s", "video_complete", "checkouts", "video_2s", "video_6s"], 9);
  const _p = _M0MPC15array5Array20unsafe__make__uninitGiE(extra_fields.len);
  const _p$2 = extra_fields.len;
  const _p$3 = extra_fields.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, _p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const extra_cols = _p;
  const profile = _M0FP2161476577143_2dalt16admetric_2dguard17platform__profile(platform);
  const currency = _M0FP2161476577143_2dalt16admetric_2dguard16detect__currency(input, platform);
  const _p$4 = _M0MPC15array5Array20unsafe__make__uninitGRP2161476577143_2dalt16admetric_2dguard9RankEntryE(headers.len);
  const _p$5 = headers.len;
  const _p$6 = headers.buf;
  let _tmp$2 = 0;
  while (true) {
    const _p$7 = _tmp$2;
    if (_p$7 < _p$5) {
      const _p$8 = _p$6[_p$7];
      const _p$9 = _M0FP2161476577143_2dalt16admetric_2dguard5lower(_M0FP2161476577143_2dalt16admetric_2dguard11trim__field(_p$8));
      _p$4.buf[_p$7] = _p$9;
      _tmp$2 = _p$7 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const platform_col = _M0FP2161476577143_2dalt16admetric_2dguard13column__index(_p$4, new _M0TPB5ArrayGsE(["platform"], 1));
  const _p$7 = _M0MPC15array5Array20unsafe__make__uninitGRP2161476577143_2dalt16admetric_2dguard9RankEntryE(headers.len);
  const _p$8 = headers.len;
  const _p$9 = headers.buf;
  let _tmp$3 = 0;
  while (true) {
    const _p$10 = _tmp$3;
    if (_p$10 < _p$8) {
      const _p$11 = _p$9[_p$10];
      const _p$12 = _M0FP2161476577143_2dalt16admetric_2dguard5lower(_M0FP2161476577143_2dalt16admetric_2dguard11trim__field(_p$11));
      _p$7.buf[_p$10] = _p$12;
      _tmp$3 = _p$10 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const currency_col = _M0FP2161476577143_2dalt16admetric_2dguard13column__index(_p$7, new _M0TPB5ArrayGsE(["currency"], 1));
  const _p$10 = _M0MPC15array5Array20unsafe__make__uninitGRP2161476577143_2dalt16admetric_2dguard9RankEntryE(headers.len);
  const _p$11 = headers.len;
  const _p$12 = headers.buf;
  let _tmp$4 = 0;
  while (true) {
    const _p$13 = _tmp$4;
    if (_p$13 < _p$11) {
      const _p$14 = _p$12[_p$13];
      const _p$15 = _M0FP2161476577143_2dalt16admetric_2dguard5lower(_M0FP2161476577143_2dalt16admetric_2dguard11trim__field(_p$14));
      _p$10.buf[_p$13] = _p$15;
      _tmp$4 = _p$13 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const category_col = _M0FP2161476577143_2dalt16admetric_2dguard13column__index(_p$10, new _M0TPB5ArrayGsE(["category"], 1));
  const _p$13 = new _M0TPB5ArrayGsE(["ctr", "cpc", "cpm", "roas"], 4);
  const _p$14 = _M0MPC15array5Array20unsafe__make__uninitGiE(_p$13.len);
  const _p$15 = _p$13.len;
  const _p$16 = _p$13.buf;
  let _tmp$5 = 0;
  while (true) {
    const _p$17 = _tmp$5;
    if (_p$17 < _p$15) {
      const _p$18 = _p$16[_p$17];
      const _p$19 = _M0MPC15array5Array20unsafe__make__uninitGRP2161476577143_2dalt16admetric_2dguard9RankEntryE(headers.len);
      const _p$20 = headers.len;
      const _p$21 = headers.buf;
      let _tmp$6 = 0;
      while (true) {
        const _p$22 = _tmp$6;
        if (_p$22 < _p$20) {
          const _p$23 = _p$21[_p$22];
          const _p$24 = _M0FP2161476577143_2dalt16admetric_2dguard5lower(_M0FP2161476577143_2dalt16admetric_2dguard11trim__field(_p$23));
          _p$19.buf[_p$22] = _p$24;
          _tmp$6 = _p$22 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$22 = _M0FP2161476577143_2dalt16admetric_2dguard13column__index(_p$19, new _M0TPB5ArrayGsE([_p$18], 1));
      _p$14.buf[_p$17] = _p$22;
      _tmp$5 = _p$17 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const metric_cols = _p$14;
  let has_metrics;
  let _p$17;
  _L: {
    _L$2: {
      const _p$18 = metric_cols.len;
      const _p$19 = metric_cols.buf;
      let _tmp$6 = 0;
      while (true) {
        const _p$20 = _tmp$6;
        if (_p$20 < _p$18) {
          const _p$21 = _p$19[_p$20];
          if (_p$21 >= 0) {
            _p$17 = true;
            break _L$2;
          }
          _tmp$6 = _p$20 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      has_metrics = false;
      break _L;
    }
    has_metrics = _p$17;
  }
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$18 = "date,campaign,impressions,clicks,spend,revenue,conversions,platform,currency,category,orders,add_to_cart,favorites,interactions,video_views,video_3s,video_complete,checkouts,video_2s,video_6s";
  out.val = `${out.val}${_p$18}`;
  if (has_metrics) {
    const _p$19 = ",ctr,cpc,cpm,roas";
    out.val = `${out.val}${_p$19}`;
  }
  let r = 1;
  while (true) {
    if (r < rows.len) {
      const _bind = r;
      if (_bind < 0 || _bind >= rows.len) {
        $panic();
      }
      const row = rows.buf[_bind];
      let campaign = _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, campaign_col);
      if (campaign === "") {
        campaign = "全部广告";
      }
      let _tmp$6;
      if (prefix_platform) {
        const _p$19 = "";
        _tmp$6 = !(platform === _p$19);
      } else {
        _tmp$6 = false;
      }
      if (_tmp$6) {
        campaign = `${platform} · ${campaign}`;
      }
      const clicks_text = clicks_col >= 0 ? _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, clicks_col) : orders_col >= 0 ? _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, orders_col) : "";
      const spend_text = spend_col >= 0 ? _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, spend_col) : "0";
      const _tmp$7 = _M0FP2161476577143_2dalt16admetric_2dguard15normalize__date(_M0FP2161476577143_2dalt16admetric_2dguard4cell(row, date_col));
      const _tmp$8 = campaign;
      const _tmp$9 = _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, impressions_col);
      const _tmp$10 = revenue_col >= 0 ? _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, revenue_col) : "";
      const _tmp$11 = conversions_col >= 0 ? _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, conversions_col) : "";
      let _tmp$12;
      let _tmp$13;
      if (platform_col >= 0) {
        const _p$19 = _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, platform_col);
        const _p$20 = "";
        _tmp$13 = !(_p$19 === _p$20);
      } else {
        _tmp$13 = false;
      }
      if (_tmp$13) {
        _tmp$12 = _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, platform_col);
      } else {
        _tmp$12 = platform;
      }
      const _tmp$14 = _tmp$12;
      let _tmp$15;
      let _tmp$16;
      if (currency_col >= 0) {
        const _p$19 = _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, currency_col);
        const _p$20 = "";
        _tmp$16 = !(_p$19 === _p$20);
      } else {
        _tmp$16 = false;
      }
      if (_tmp$16) {
        _tmp$15 = _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, currency_col);
      } else {
        _tmp$15 = currency;
      }
      const _tmp$17 = _tmp$15;
      let _tmp$18;
      let _tmp$19;
      if (category_col >= 0) {
        const _p$19 = _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, category_col);
        const _p$20 = "";
        _tmp$19 = !(_p$19 === _p$20);
      } else {
        _tmp$19 = false;
      }
      if (_tmp$19) {
        _tmp$18 = _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, category_col);
      } else {
        _tmp$18 = profile.category;
      }
      const fields = new _M0TPB5ArrayGsE([_tmp$7, _tmp$8, _tmp$9, clicks_text, spend_text, _tmp$10, _tmp$11, _tmp$14, _tmp$17, _tmp$18, orders_col >= 0 ? _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, orders_col) : ""], 11);
      _M0IPB13StringBuilderPB6Logger11write__char(out, 10);
      const _p$19 = _M0FP2161476577143_2dalt16admetric_2dguard14join__csv__row(fields);
      out.val = `${out.val}${_p$19}`;
      const _bind$2 = extra_cols.len;
      const _bind$3 = extra_cols.buf;
      let _tmp$20 = 0;
      while (true) {
        const _ = _tmp$20;
        if (_ < _bind$2) {
          const col = _bind$3[_];
          _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
          const _p$20 = _M0FP2161476577143_2dalt16admetric_2dguard11csv__escape(col >= 0 ? _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, col) : "");
          out.val = `${out.val}${_p$20}`;
          _tmp$20 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (has_metrics) {
        const _bind$4 = metric_cols.len;
        const _bind$5 = metric_cols.buf;
        let _tmp$21 = 0;
        while (true) {
          const _ = _tmp$21;
          if (_ < _bind$4) {
            const col = _bind$5[_];
            _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
            const _p$20 = _M0FP2161476577143_2dalt16admetric_2dguard11csv__escape(_M0FP2161476577143_2dalt16admetric_2dguard4cell(row, col));
            out.val = `${out.val}${_p$20}`;
            _tmp$21 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      }
      r = r + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP2161476577143_2dalt16admetric_2dguard14normalize__csv(input) {
  return _M0FP2161476577143_2dalt16admetric_2dguard18normalize__csv__as(input, _M0FP2161476577143_2dalt16admetric_2dguard16detect__platform(input), false);
}
function _M0FP2161476577143_2dalt16admetric_2dguard14platform__keys(rows) {
  const keys = new _M0TPB5ArrayGsE([], 0);
  const _bind = rows.len;
  const _bind$2 = rows.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const row = _bind$2[_];
      const key = `${row.platform}|${row.currency}`;
      if (!_M0MPC15array5Array8containsGsE(keys, key)) {
        _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(keys, key);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return keys;
}
function _M0FP2161476577143_2dalt16admetric_2dguard12usable__rowsN8optionalS1857(row, col) {
  if (col < 0 || _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, col) === "") {
    return 0;
  } else {
    const _bind = _M0FP2161476577143_2dalt16admetric_2dguard14usable__number(row, col);
    if (_bind.$tag === 1) {
      const _Some = _bind;
      return _Some._0;
    } else {
      return 0;
    }
  }
}
function _M0FP2161476577143_2dalt16admetric_2dguard12usable__rows(canonical) {
  const parsed = _M0FP2161476577143_2dalt16admetric_2dguard10parse__csv(canonical);
  const out = new _M0TPB5ArrayGRP2161476577143_2dalt16admetric_2dguard6DayRowE([], 0);
  if (parsed.len === 0) {
    return out;
  }
  if (0 >= parsed.len) {
    $panic();
  }
  const headers = parsed.buf[0];
  const date_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "date");
  const group_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "campaign");
  const impressions_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "impressions");
  const clicks_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "clicks");
  const spend_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "spend");
  const revenue_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "revenue");
  const conversions_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "conversions");
  const orders_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "orders");
  const cart_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "add_to_cart");
  const favorites_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "favorites");
  const interactions_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "interactions");
  const views_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "video_views");
  const video_3s_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "video_3s");
  const complete_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "video_complete");
  const checkouts_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "checkouts");
  const video_2s_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "video_2s");
  const video_6s_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "video_6s");
  const platform_col = _M0FP2161476577143_2dalt16admetric_2dguard10exact__col(headers, "platform");
  const currency_col = _M0FP2161476577143_2dalt16admetric_2dguard10exact__col(headers, "currency");
  const category_col = _M0FP2161476577143_2dalt16admetric_2dguard10exact__col(headers, "category");
  let r = 1;
  while (true) {
    if (r < parsed.len) {
      const _bind = r;
      if (_bind < 0 || _bind >= parsed.len) {
        $panic();
      }
      const row = parsed.buf[_bind];
      const date_text = _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, date_col);
      const group = _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, group_col);
      const impressions = _M0FP2161476577143_2dalt16admetric_2dguard14usable__number(row, impressions_col);
      const clicks = _M0FP2161476577143_2dalt16admetric_2dguard14usable__number(row, clicks_col);
      const spend = _M0FP2161476577143_2dalt16admetric_2dguard14usable__number(row, spend_col);
      const revenue_text = _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, revenue_col);
      const conversions_text = _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, conversions_col);
      const orders_text = _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, orders_col);
      const revenue = revenue_text === "" ? _M0FP2161476577143_2dalt16admetric_2dguard12usable__rowsN6constrS1858 : _M0FP2161476577143_2dalt16admetric_2dguard14usable__number(row, revenue_col);
      const conversions = conversions_text === "" ? _M0FP2161476577143_2dalt16admetric_2dguard12usable__rowsN6constrS1859 : _M0FP2161476577143_2dalt16admetric_2dguard14usable__number(row, conversions_col);
      const _bind$2 = _M0FP2161476577143_2dalt16admetric_2dguard11parse__date(date_text);
      if (_bind$2 === undefined) {
      } else {
        const _Some = _bind$2;
        const _ordinal = _Some;
        if (impressions.$tag === 1) {
          const _Some$2 = impressions;
          const _imp = _Some$2._0;
          if (clicks.$tag === 1) {
            const _Some$3 = clicks;
            const _clk = _Some$3._0;
            if (spend.$tag === 1) {
              const _Some$4 = spend;
              const _sp = _Some$4._0;
              if (revenue.$tag === 1) {
                const _Some$5 = revenue;
                const _rev = _Some$5._0;
                if (conversions.$tag === 1) {
                  const _Some$6 = conversions;
                  const _conv = _Some$6._0;
                  let _tmp;
                  const _p = "";
                  if (!(group === _p)) {
                    _tmp = !(_imp === 0 && _clk > 0);
                  } else {
                    _tmp = false;
                  }
                  if (_tmp) {
                    const platform = _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, platform_col);
                    const _tmp$2 = _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, currency_col);
                    const _tmp$3 = _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, category_col);
                    let _tmp$4;
                    if (revenue_col >= 0) {
                      const _p$2 = "";
                      _tmp$4 = !(revenue_text === _p$2);
                    } else {
                      _tmp$4 = false;
                    }
                    const _tmp$5 = _tmp$4;
                    let _tmp$6;
                    if (conversions_col >= 0) {
                      const _p$2 = "";
                      _tmp$6 = !(conversions_text === _p$2);
                    } else {
                      _tmp$6 = false;
                    }
                    const _tmp$7 = _tmp$6;
                    const _tmp$8 = _M0FP2161476577143_2dalt16admetric_2dguard12usable__rowsN8optionalS1857(row, orders_col);
                    let _tmp$9;
                    if (orders_col >= 0) {
                      const _p$2 = "";
                      _tmp$9 = !(orders_text === _p$2);
                    } else {
                      _tmp$9 = false;
                    }
                    _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(out, new _M0TP2161476577143_2dalt16admetric_2dguard6DayRow(date_text, _ordinal, group, platform, _tmp$2, _tmp$3, _imp, _clk, _sp, _rev, _tmp$5, _conv, _tmp$7, _tmp$8, _tmp$9, _M0FP2161476577143_2dalt16admetric_2dguard12usable__rowsN8optionalS1857(row, cart_col), _M0FP2161476577143_2dalt16admetric_2dguard12usable__rowsN8optionalS1857(row, favorites_col), _M0FP2161476577143_2dalt16admetric_2dguard12usable__rowsN8optionalS1857(row, interactions_col), _M0FP2161476577143_2dalt16admetric_2dguard12usable__rowsN8optionalS1857(row, views_col), _M0FP2161476577143_2dalt16admetric_2dguard12usable__rowsN8optionalS1857(row, video_3s_col), _M0FP2161476577143_2dalt16admetric_2dguard12usable__rowsN8optionalS1857(row, complete_col), _M0FP2161476577143_2dalt16admetric_2dguard12usable__rowsN8optionalS1857(row, checkouts_col), _M0FP2161476577143_2dalt16admetric_2dguard12usable__rowsN8optionalS1857(row, video_2s_col), _M0FP2161476577143_2dalt16admetric_2dguard12usable__rowsN8optionalS1857(row, video_6s_col)));
                  }
                }
              }
            }
          }
        }
      }
      r = r + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP2161476577143_2dalt16admetric_2dguard28insights__csv__with__targets(input, target_cpa, target_roas) {
  const rows = _M0FP2161476577143_2dalt16admetric_2dguard12usable__rows(_M0FP2161476577143_2dalt16admetric_2dguard14normalize__csv(input));
  const platforms = new _M0TPB5ArrayGRP2161476577143_2dalt16admetric_2dguard16PlatformInsightsE([], 0);
  const ranking = new _M0TPB5ArrayGRP2161476577143_2dalt16admetric_2dguard9RankEntryE([], 0);
  const alerts = new _M0TPB5ArrayGRP2161476577143_2dalt16admetric_2dguard5AlertE([], 0);
  const _bind = _M0FP2161476577143_2dalt16admetric_2dguard14platform__keys(rows);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const key = _bind$3[_];
      const _p = new _M0TPB5ArrayGRP2161476577143_2dalt16admetric_2dguard6DayRowE([], 0);
      const _p$2 = rows.len;
      const _p$3 = rows.buf;
      let mine;
      let _tmp$2 = 0;
      while (true) {
        const _p$4 = _tmp$2;
        if (_p$4 < _p$2) {
          const _p$5 = _p$3[_p$4];
          if (`${_p$5.platform}|${_p$5.currency}` === key) {
            _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(_p, _p$5);
          }
          _tmp$2 = _p$4 + 1 | 0;
          continue;
        } else {
          mine = _p;
          break;
        }
      }
      if (0 >= mine.len) {
        $panic();
      }
      const first = mine.buf[0];
      const profile = _M0FP2161476577143_2dalt16admetric_2dguard17platform__profile(first.platform);
      const block_ranking = _M0FP2161476577143_2dalt16admetric_2dguard14build__ranking(mine, target_cpa, target_roas);
      const block_alerts = _M0FP2161476577143_2dalt16admetric_2dguard13build__alerts(mine, target_cpa, target_roas);
      _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(platforms, new _M0TP2161476577143_2dalt16admetric_2dguard16PlatformInsights(first.platform, first.currency, profile.category, profile.focus, profile.primary_metric, block_ranking, block_alerts));
      const _bind$4 = block_ranking.len;
      const _bind$5 = block_ranking.buf;
      let _tmp$3 = 0;
      while (true) {
        const _$2 = _tmp$3;
        if (_$2 < _bind$4) {
          const entry = _bind$5[_$2];
          _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(ranking, entry);
          _tmp$3 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$6 = block_alerts.len;
      const _bind$7 = block_alerts.buf;
      let _tmp$4 = 0;
      while (true) {
        const _$2 = _tmp$4;
        if (_$2 < _bind$6) {
          const alert = _bind$7[_$2];
          _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(alerts, alert);
          _tmp$4 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP2161476577143_2dalt16admetric_2dguard8Insights(ranking, alerts, platforms);
}
function _M0FP2161476577143_2dalt16admetric_2dguard22alerts__list__markdown(alerts) {
  if (alerts.len === 0) {
    return "烧钱报警：暂无报警，花费和成本都在正常范围。";
  }
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = `烧钱报警 ${_M0MPC13int3Int18to__string_2einner(alerts.len, 10)} 条：`;
  out.val = `${out.val}${_p}`;
  const _bind = alerts.len;
  const _bind$2 = alerts.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const alert = _bind$2[_];
      const _p$2 = `\n- ⚠️ ${alert.message}`;
      out.val = `${out.val}${_p$2}`;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP2161476577143_2dalt16admetric_2dguard20alerts__to__markdown(insights) {
  if (insights.platforms.len <= 1) {
    return _M0FP2161476577143_2dalt16admetric_2dguard22alerts__list__markdown(insights.alerts);
  }
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let first = true;
  const _bind = insights.platforms;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const block = _bind$3[_];
      if (!first) {
        const _p = "\n\n";
        out.val = `${out.val}${_p}`;
      }
      first = false;
      const _p = block.platform;
      const _tmp$2 = _p === "" ? "通用报表" : _p;
      const _p$2 = block.currency;
      const _p$3 = `### ${_tmp$2}${_p$2 === "" ? "" : ` · ${_p$2}`}（${block.focus}）\n`;
      out.val = `${out.val}${_p$3}`;
      const _p$4 = _M0FP2161476577143_2dalt16admetric_2dguard22alerts__list__markdown(block.alerts);
      out.val = `${out.val}${_p$4}`;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP2161476577143_2dalt16admetric_2dguard24ranking__table__markdown(ranking) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "| 名次 | 广告组/素材 | 展示 | 点击 | 花费 | 收入 | 点击率 | 每次点击成本 | 收入回报 | 平台重点指标 | 提醒 |\n";
  out.val = `${out.val}${_p}`;
  const _p$2 = "| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- | --- |\n";
  out.val = `${out.val}${_p$2}`;
  let i = 0;
  while (true) {
    if (i < ranking.len) {
      const _bind = i;
      if (_bind < 0 || _bind >= ranking.len) {
        $panic();
      }
      const entry = ranking.buf[_bind];
      const metrics = _M0FP2161476577143_2dalt16admetric_2dguard14entry__metrics(entry);
      const _p$3 = `| ${_M0MPC13int3Int18to__string_2einner(i + 1 | 0, 10)} | ${_M0FP2161476577143_2dalt16admetric_2dguard12escape__pipe(entry.group)} | ${_M0FP2161476577143_2dalt16admetric_2dguard14format__number(entry.impressions)} | ${_M0FP2161476577143_2dalt16admetric_2dguard14format__number(entry.clicks)} | ${_M0FP2161476577143_2dalt16admetric_2dguard13format__fixed(entry.spend, 2)} | ${_M0FP2161476577143_2dalt16admetric_2dguard13format__fixed(entry.revenue, 2)} | ${_M0FP2161476577143_2dalt16admetric_2dguard13percent__text(metrics.ctr)}（第${_M0MPC13int3Int18to__string_2einner(entry.rank_ctr, 10)}） | ${_M0FP2161476577143_2dalt16admetric_2dguard11fixed__text(metrics.cpc)}（第${_M0MPC13int3Int18to__string_2einner(entry.rank_cpc, 10)}） | ${_M0FP2161476577143_2dalt16admetric_2dguard11fixed__text(metrics.roas)}（第${_M0MPC13int3Int18to__string_2einner(entry.rank_roas, 10)}） | ${_M0FP2161476577143_2dalt16admetric_2dguard11focus__text(entry)} | ${entry.flags.len === 0 ? "—" : `🔴 ${_M0FP2161476577143_2dalt16admetric_2dguard10join__text(entry.flags, "；")}`} |\n`;
      out.val = `${out.val}${_p$3}`;
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP2161476577143_2dalt16admetric_2dguard21ranking__to__markdown(insights) {
  let _tmp;
  if (insights.platforms.len === 1) {
    const _bind = insights.platforms;
    if (0 >= _bind.len) {
      $panic();
    }
    _tmp = _bind.buf[0].platform === "";
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0FP2161476577143_2dalt16admetric_2dguard24ranking__table__markdown(insights.ranking);
  }
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let first = true;
  const _bind = insights.platforms;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$2) {
      const block = _bind$3[_];
      if (!first) {
        const _p = "\n";
        out.val = `${out.val}${_p}`;
      }
      first = false;
      const _p = block.platform;
      const _tmp$3 = _p === "" ? "通用报表" : _p;
      const _p$2 = block.currency;
      const _p$3 = `### ${_tmp$3}${_p$2 === "" ? "" : ` · ${_p$2}`}排行榜（${block.focus}）\n`;
      out.val = `${out.val}${_p$3}`;
      const _p$4 = _M0FP2161476577143_2dalt16admetric_2dguard24ranking__table__markdown(block.ranking);
      out.val = `${out.val}${_p$4}`;
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP2161476577143_2dalt16admetric_2dguard12alerts__json(alerts) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "[";
  out.val = `${out.val}${_p}`;
  let first = true;
  const _bind = alerts.len;
  const _bind$2 = alerts.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const alert = _bind$2[_];
      if (!first) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
      }
      first = false;
      const _p$2 = "{\"kind\":";
      out.val = `${out.val}${_p$2}`;
      const _p$3 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(alert.kind);
      out.val = `${out.val}${_p$3}`;
      const _p$4 = ",\"group\":";
      out.val = `${out.val}${_p$4}`;
      const _p$5 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(alert.group);
      out.val = `${out.val}${_p$5}`;
      const _p$6 = ",\"platform\":";
      out.val = `${out.val}${_p$6}`;
      const _p$7 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(alert.platform);
      out.val = `${out.val}${_p$7}`;
      const _p$8 = ",\"currency\":";
      out.val = `${out.val}${_p$8}`;
      const _p$9 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(alert.currency);
      out.val = `${out.val}${_p$9}`;
      const _p$10 = ",\"date\":";
      out.val = `${out.val}${_p$10}`;
      const _p$11 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(alert.date);
      out.val = `${out.val}${_p$11}`;
      const _p$12 = ",\"message\":";
      out.val = `${out.val}${_p$12}`;
      const _p$13 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(alert.message);
      out.val = `${out.val}${_p$13}`;
      _M0IPB13StringBuilderPB6Logger11write__char(out, 125);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$2 = "]";
  out.val = `${out.val}${_p$2}`;
  return out.val;
}
function _M0FP2161476577143_2dalt16admetric_2dguard13ranking__json(ranking) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "[";
  out.val = `${out.val}${_p}`;
  let first = true;
  const _bind = ranking.len;
  const _bind$2 = ranking.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const entry = _bind$2[_];
      if (!first) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
      }
      first = false;
      const metrics = _M0FP2161476577143_2dalt16admetric_2dguard14entry__metrics(entry);
      const _bind$3 = _M0FP2161476577143_2dalt16admetric_2dguard13focus__metric(entry);
      const _focus_label = _bind$3._0;
      const _focus_value = _bind$3._1;
      const _focus_is_percent = _bind$3._3;
      const _p$2 = "{\"group\":";
      out.val = `${out.val}${_p$2}`;
      const _p$3 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(entry.group);
      out.val = `${out.val}${_p$3}`;
      const _p$4 = ",\"platform\":";
      out.val = `${out.val}${_p$4}`;
      const _p$5 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(entry.platform);
      out.val = `${out.val}${_p$5}`;
      const _p$6 = ",\"currency\":";
      out.val = `${out.val}${_p$6}`;
      const _p$7 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(entry.currency);
      out.val = `${out.val}${_p$7}`;
      const _p$8 = ",\"category\":";
      out.val = `${out.val}${_p$8}`;
      const _p$9 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(entry.category);
      out.val = `${out.val}${_p$9}`;
      const _p$10 = ",\"impressions\":";
      out.val = `${out.val}${_p$10}`;
      const _p$11 = _M0FP2161476577143_2dalt16admetric_2dguard14format__number(entry.impressions);
      out.val = `${out.val}${_p$11}`;
      const _p$12 = ",\"clicks\":";
      out.val = `${out.val}${_p$12}`;
      const _p$13 = _M0FP2161476577143_2dalt16admetric_2dguard14format__number(entry.clicks);
      out.val = `${out.val}${_p$13}`;
      const _p$14 = ",\"spend\":";
      out.val = `${out.val}${_p$14}`;
      const _p$15 = _M0FP2161476577143_2dalt16admetric_2dguard14format__number(entry.spend);
      out.val = `${out.val}${_p$15}`;
      const _p$16 = ",\"revenue\":";
      out.val = `${out.val}${_p$16}`;
      const _p$17 = _M0FP2161476577143_2dalt16admetric_2dguard14format__number(entry.revenue);
      out.val = `${out.val}${_p$17}`;
      const _p$18 = ",\"conversions\":";
      out.val = `${out.val}${_p$18}`;
      const _p$19 = _M0FP2161476577143_2dalt16admetric_2dguard14format__number(entry.conversions);
      out.val = `${out.val}${_p$19}`;
      const _p$20 = ",\"orders\":";
      out.val = `${out.val}${_p$20}`;
      const _p$21 = _M0FP2161476577143_2dalt16admetric_2dguard14format__number(entry.orders);
      out.val = `${out.val}${_p$21}`;
      const _p$22 = ",\"add_to_cart\":";
      out.val = `${out.val}${_p$22}`;
      const _p$23 = _M0FP2161476577143_2dalt16admetric_2dguard14format__number(entry.add_to_cart);
      out.val = `${out.val}${_p$23}`;
      const _p$24 = ",\"favorites\":";
      out.val = `${out.val}${_p$24}`;
      const _p$25 = _M0FP2161476577143_2dalt16admetric_2dguard14format__number(entry.favorites);
      out.val = `${out.val}${_p$25}`;
      const _p$26 = ",\"interactions\":";
      out.val = `${out.val}${_p$26}`;
      const _p$27 = _M0FP2161476577143_2dalt16admetric_2dguard14format__number(entry.interactions);
      out.val = `${out.val}${_p$27}`;
      const _p$28 = ",\"video_views\":";
      out.val = `${out.val}${_p$28}`;
      const _p$29 = _M0FP2161476577143_2dalt16admetric_2dguard14format__number(entry.video_views);
      out.val = `${out.val}${_p$29}`;
      const _p$30 = ",\"video_3s\":";
      out.val = `${out.val}${_p$30}`;
      const _p$31 = _M0FP2161476577143_2dalt16admetric_2dguard14format__number(entry.video_3s);
      out.val = `${out.val}${_p$31}`;
      const _p$32 = ",\"video_complete\":";
      out.val = `${out.val}${_p$32}`;
      const _p$33 = _M0FP2161476577143_2dalt16admetric_2dguard14format__number(entry.video_complete);
      out.val = `${out.val}${_p$33}`;
      const _p$34 = ",\"checkouts\":";
      out.val = `${out.val}${_p$34}`;
      const _p$35 = _M0FP2161476577143_2dalt16admetric_2dguard14format__number(entry.checkouts);
      out.val = `${out.val}${_p$35}`;
      const _p$36 = ",\"video_2s\":";
      out.val = `${out.val}${_p$36}`;
      const _p$37 = _M0FP2161476577143_2dalt16admetric_2dguard14format__number(entry.video_2s);
      out.val = `${out.val}${_p$37}`;
      const _p$38 = ",\"video_6s\":";
      out.val = `${out.val}${_p$38}`;
      const _p$39 = _M0FP2161476577143_2dalt16admetric_2dguard14format__number(entry.video_6s);
      out.val = `${out.val}${_p$39}`;
      const _p$40 = ",\"ctr\":";
      out.val = `${out.val}${_p$40}`;
      const _p$41 = _M0FP2161476577143_2dalt16admetric_2dguard12json__metric(metrics.ctr);
      out.val = `${out.val}${_p$41}`;
      const _p$42 = ",\"cpc\":";
      out.val = `${out.val}${_p$42}`;
      const _p$43 = _M0FP2161476577143_2dalt16admetric_2dguard12json__metric(metrics.cpc);
      out.val = `${out.val}${_p$43}`;
      const _p$44 = ",\"roas\":";
      out.val = `${out.val}${_p$44}`;
      const _p$45 = _M0FP2161476577143_2dalt16admetric_2dguard12json__metric(metrics.roas);
      out.val = `${out.val}${_p$45}`;
      const _p$46 = ",\"focus_label\":";
      out.val = `${out.val}${_p$46}`;
      const _p$47 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(_focus_label);
      out.val = `${out.val}${_p$47}`;
      const _p$48 = ",\"focus_value\":";
      out.val = `${out.val}${_p$48}`;
      const _p$49 = _M0FP2161476577143_2dalt16admetric_2dguard12json__metric(_focus_value);
      out.val = `${out.val}${_p$49}`;
      const _p$50 = ",\"focus_is_percent\":";
      out.val = `${out.val}${_p$50}`;
      const _p$51 = _focus_is_percent ? "true" : "false";
      out.val = `${out.val}${_p$51}`;
      const _p$52 = ",\"rank_ctr\":";
      out.val = `${out.val}${_p$52}`;
      const _p$53 = _M0MPC13int3Int18to__string_2einner(entry.rank_ctr, 10);
      out.val = `${out.val}${_p$53}`;
      const _p$54 = ",\"rank_cpc\":";
      out.val = `${out.val}${_p$54}`;
      const _p$55 = _M0MPC13int3Int18to__string_2einner(entry.rank_cpc, 10);
      out.val = `${out.val}${_p$55}`;
      const _p$56 = ",\"rank_roas\":";
      out.val = `${out.val}${_p$56}`;
      const _p$57 = _M0MPC13int3Int18to__string_2einner(entry.rank_roas, 10);
      out.val = `${out.val}${_p$57}`;
      const _p$58 = ",\"ctr_early\":";
      out.val = `${out.val}${_p$58}`;
      const _p$59 = _M0FP2161476577143_2dalt16admetric_2dguard12json__metric(entry.ctr_early);
      out.val = `${out.val}${_p$59}`;
      const _p$60 = ",\"ctr_late\":";
      out.val = `${out.val}${_p$60}`;
      const _p$61 = _M0FP2161476577143_2dalt16admetric_2dguard12json__metric(entry.ctr_late);
      out.val = `${out.val}${_p$61}`;
      const _p$62 = ",\"flags\":[";
      out.val = `${out.val}${_p$62}`;
      let first_flag = true;
      const _bind$4 = entry.flags;
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$5) {
          const flag = _bind$6[_$2];
          if (!first_flag) {
            _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
          }
          first_flag = false;
          const _p$63 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(flag);
          out.val = `${out.val}${_p$63}`;
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$63 = "]}";
      out.val = `${out.val}${_p$63}`;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$2 = "]";
  out.val = `${out.val}${_p$2}`;
  return out.val;
}
function _M0FP2161476577143_2dalt16admetric_2dguard18insights__to__json(insights) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"alerts\":";
  out.val = `${out.val}${_p}`;
  const _p$2 = _M0FP2161476577143_2dalt16admetric_2dguard12alerts__json(insights.alerts);
  out.val = `${out.val}${_p$2}`;
  const _p$3 = ",\"ranking\":";
  out.val = `${out.val}${_p$3}`;
  const _p$4 = _M0FP2161476577143_2dalt16admetric_2dguard13ranking__json(insights.ranking);
  out.val = `${out.val}${_p$4}`;
  const _p$5 = ",\"platforms\":[";
  out.val = `${out.val}${_p$5}`;
  let first = true;
  const _bind = insights.platforms;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const block = _bind$3[_];
      if (!first) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
      }
      first = false;
      const _p$6 = "{\"platform\":";
      out.val = `${out.val}${_p$6}`;
      const _p$7 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(block.platform);
      out.val = `${out.val}${_p$7}`;
      const _p$8 = ",\"display_name\":";
      out.val = `${out.val}${_p$8}`;
      const _p$9 = block.platform;
      const _p$10 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(_p$9 === "" ? "通用报表" : _p$9);
      out.val = `${out.val}${_p$10}`;
      const _p$11 = ",\"currency\":";
      out.val = `${out.val}${_p$11}`;
      const _p$12 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(block.currency);
      out.val = `${out.val}${_p$12}`;
      const _p$13 = ",\"category\":";
      out.val = `${out.val}${_p$13}`;
      const _p$14 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(block.category);
      out.val = `${out.val}${_p$14}`;
      const _p$15 = ",\"focus\":";
      out.val = `${out.val}${_p$15}`;
      const _p$16 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(block.focus);
      out.val = `${out.val}${_p$16}`;
      const _p$17 = ",\"primary_metric\":";
      out.val = `${out.val}${_p$17}`;
      const _p$18 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(block.primary_metric);
      out.val = `${out.val}${_p$18}`;
      const _p$19 = ",\"alerts\":";
      out.val = `${out.val}${_p$19}`;
      const _p$20 = _M0FP2161476577143_2dalt16admetric_2dguard12alerts__json(block.alerts);
      out.val = `${out.val}${_p$20}`;
      const _p$21 = ",\"ranking\":";
      out.val = `${out.val}${_p$21}`;
      const _p$22 = _M0FP2161476577143_2dalt16admetric_2dguard13ranking__json(block.ranking);
      out.val = `${out.val}${_p$22}`;
      const _p$23 = ",\"alerts_markdown\":";
      out.val = `${out.val}${_p$23}`;
      const _p$24 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(_M0FP2161476577143_2dalt16admetric_2dguard22alerts__list__markdown(block.alerts));
      out.val = `${out.val}${_p$24}`;
      const _p$25 = ",\"ranking_markdown\":";
      out.val = `${out.val}${_p$25}`;
      const _p$26 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(_M0FP2161476577143_2dalt16admetric_2dguard24ranking__table__markdown(block.ranking));
      out.val = `${out.val}${_p$26}`;
      _M0IPB13StringBuilderPB6Logger11write__char(out, 125);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$6 = "]}";
  out.val = `${out.val}${_p$6}`;
  return out.val;
}
function _M0FP2161476577143_2dalt16admetric_2dguard11merge__csvs(inputs) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "date,campaign,impressions,clicks,spend,revenue,conversions,platform,currency,category,orders,add_to_cart,favorites,interactions,video_views,video_3s,video_complete,checkouts,video_2s,video_6s";
  out.val = `${out.val}${_p}`;
  const _bind = inputs.len;
  const _bind$2 = inputs.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const input = _bind$2[_];
      const normalized = _M0FP2161476577143_2dalt16admetric_2dguard18normalize__csv__as(input, _M0FP2161476577143_2dalt16admetric_2dguard16detect__platform(input), true);
      const rows = _M0FP2161476577143_2dalt16admetric_2dguard10parse__csv(normalized);
      let r = 1;
      while (true) {
        if (r < rows.len) {
          _M0IPB13StringBuilderPB6Logger11write__char(out, 10);
          const _bind$3 = r;
          if (_bind$3 < 0 || _bind$3 >= rows.len) {
            $panic();
          }
          const _p$2 = _M0FP2161476577143_2dalt16admetric_2dguard14join__csv__row(rows.buf[_bind$3]);
          out.val = `${out.val}${_p$2}`;
          r = r + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP2161476577143_2dalt16admetric_2dguard17dedupe__canonical(canonical) {
  const rows = _M0FP2161476577143_2dalt16admetric_2dguard10parse__csv(canonical);
  if (rows.len <= 1) {
    return { _0: canonical, _1: "{\"removed_exact\":0,\"overlap_warnings\":[]}" };
  }
  if (0 >= rows.len) {
    $panic();
  }
  const headers = rows.buf[0];
  const date_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "date");
  const group_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "campaign");
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRP2161476577143_2dalt16admetric_2dguard9RankEntryE(headers.len);
  const _p$2 = headers.len;
  const _p$3 = headers.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0FP2161476577143_2dalt16admetric_2dguard5lower(_M0FP2161476577143_2dalt16admetric_2dguard11trim__field(_p$5));
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const platform_col = _M0FP2161476577143_2dalt16admetric_2dguard13column__index(_p, new _M0TPB5ArrayGsE(["platform"], 1));
  const seen_lines = new _M0TPB5ArrayGsE([], 0);
  const seen_keys = new _M0TPB5ArrayGsE([], 0);
  const warnings = new _M0TPB5ArrayGsE([], 0);
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$4 = _M0FP2161476577143_2dalt16admetric_2dguard14join__csv__row(headers);
  out.val = `${out.val}${_p$4}`;
  let removed = 0;
  let r = 1;
  while (true) {
    if (r < rows.len) {
      const _bind = r;
      if (_bind < 0 || _bind >= rows.len) {
        $panic();
      }
      const row = rows.buf[_bind];
      const line = _M0FP2161476577143_2dalt16admetric_2dguard14join__csv__row(row);
      if (_M0MPC15array5Array8containsGsE(seen_lines, line)) {
        removed = removed + 1 | 0;
      } else {
        _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(seen_lines, line);
        const key = `${_M0FP2161476577143_2dalt16admetric_2dguard4cell(row, platform_col)}|${_M0FP2161476577143_2dalt16admetric_2dguard4cell(row, group_col)}|${_M0FP2161476577143_2dalt16admetric_2dguard4cell(row, date_col)}`;
        if (_M0MPC15array5Array8containsGsE(seen_keys, key) && warnings.len < 20) {
          const warning = `同平台同广告组同日期有多行且数字不同（${_M0FP2161476577143_2dalt16admetric_2dguard4cell(row, platform_col)} · ${_M0FP2161476577143_2dalt16admetric_2dguard4cell(row, group_col)} · ${_M0FP2161476577143_2dalt16admetric_2dguard4cell(row, date_col)}）：可能是素材级多行，也可能是重叠日期重复导出；已保留并计入，请核对是否重复累计`;
          if (!_M0MPC15array5Array8containsGsE(warnings, warning)) {
            _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(warnings, warning);
          }
        } else {
          if (!_M0MPC15array5Array8containsGsE(seen_keys, key)) {
            _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(seen_keys, key);
          }
        }
        _M0IPB13StringBuilderPB6Logger11write__char(out, 10);
        out.val = `${out.val}${line}`;
      }
      r = r + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const json = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$5 = "{\"removed_exact\":";
  json.val = `${json.val}${_p$5}`;
  const _p$6 = _M0MPC13int3Int18to__string_2einner(removed, 10);
  json.val = `${json.val}${_p$6}`;
  const _p$7 = ",\"overlap_warnings\":[";
  json.val = `${json.val}${_p$7}`;
  let first = true;
  const _bind = warnings.len;
  const _bind$2 = warnings.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind) {
      const warning = _bind$2[_];
      if (!first) {
        _M0IPB13StringBuilderPB6Logger11write__char(json, 44);
      }
      first = false;
      const _p$8 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(warning);
      json.val = `${json.val}${_p$8}`;
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$8 = "]}";
  json.val = `${json.val}${_p$8}`;
  return { _0: out.val, _1: json.val };
}
function _M0FP2161476577143_2dalt16admetric_2dguard14overview__jsonN3numS2054(row, col) {
  if (col < 0 || _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, col) === "") {
    return 0;
  } else {
    const _bind = _M0FP2161476577143_2dalt16admetric_2dguard13parse__number(_M0FP2161476577143_2dalt16admetric_2dguard4cell(row, col));
    if (_bind.$tag === 1) {
      const _Some = _bind;
      return _Some._0;
    } else {
      return 0;
    }
  }
}
function _M0FP2161476577143_2dalt16admetric_2dguard14overview__json(canonical) {
  const rows = _M0FP2161476577143_2dalt16admetric_2dguard10parse__csv(canonical);
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"by_currency\":[";
  out.val = `${out.val}${_p}`;
  if (rows.len <= 1) {
    const _p$2 = "],\"note\":\"无数据\"}";
    out.val = `${out.val}${_p$2}`;
    return out.val;
  }
  if (0 >= rows.len) {
    $panic();
  }
  const headers = rows.buf[0];
  const spend_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "spend");
  const revenue_col = _M0FP2161476577143_2dalt16admetric_2dguard13field__column(headers, "revenue");
  const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGRP2161476577143_2dalt16admetric_2dguard9RankEntryE(headers.len);
  const _p$3 = headers.len;
  const _p$4 = headers.buf;
  let _tmp = 0;
  while (true) {
    const _p$5 = _tmp;
    if (_p$5 < _p$3) {
      const _p$6 = _p$4[_p$5];
      const _p$7 = _M0FP2161476577143_2dalt16admetric_2dguard5lower(_M0FP2161476577143_2dalt16admetric_2dguard11trim__field(_p$6));
      _p$2.buf[_p$5] = _p$7;
      _tmp = _p$5 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const platform_col = _M0FP2161476577143_2dalt16admetric_2dguard13column__index(_p$2, new _M0TPB5ArrayGsE(["platform"], 1));
  const _p$5 = _M0MPC15array5Array20unsafe__make__uninitGRP2161476577143_2dalt16admetric_2dguard9RankEntryE(headers.len);
  const _p$6 = headers.len;
  const _p$7 = headers.buf;
  let _tmp$2 = 0;
  while (true) {
    const _p$8 = _tmp$2;
    if (_p$8 < _p$6) {
      const _p$9 = _p$7[_p$8];
      const _p$10 = _M0FP2161476577143_2dalt16admetric_2dguard5lower(_M0FP2161476577143_2dalt16admetric_2dguard11trim__field(_p$9));
      _p$5.buf[_p$8] = _p$10;
      _tmp$2 = _p$8 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const currency_col = _M0FP2161476577143_2dalt16admetric_2dguard13column__index(_p$5, new _M0TPB5ArrayGsE(["currency"], 1));
  const currencies = new _M0TPB5ArrayGsE([], 0);
  let r = 1;
  while (true) {
    if (r < rows.len) {
      const _bind = r;
      if (_bind < 0 || _bind >= rows.len) {
        $panic();
      }
      const c = _M0FP2161476577143_2dalt16admetric_2dguard4cell(rows.buf[_bind], currency_col);
      if (!_M0MPC15array5Array8containsGsE(currencies, c)) {
        _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(currencies, c);
      }
      r = r + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let first_currency = true;
  const _bind = currencies.len;
  const _bind$2 = currencies.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind) {
      const currency = _bind$2[_];
      let ad_spend = 0;
      let attributed = 0;
      let store_sales = 0;
      let has_store = false;
      const platform_revenue = new _M0TPB5ArrayGUsdEE([], 0);
      let i = 1;
      while (true) {
        if (i < rows.len) {
          const _bind$3 = i;
          if (_bind$3 < 0 || _bind$3 >= rows.len) {
            $panic();
          }
          const row = rows.buf[_bind$3];
          if (_M0FP2161476577143_2dalt16admetric_2dguard4cell(row, currency_col) === currency) {
            const platform = _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, platform_col);
            if (platform === "Shopify") {
              has_store = true;
              store_sales = store_sales + _M0FP2161476577143_2dalt16admetric_2dguard14overview__jsonN3numS2054(row, revenue_col);
            } else {
              ad_spend = ad_spend + _M0FP2161476577143_2dalt16admetric_2dguard14overview__jsonN3numS2054(row, spend_col);
              const rev = _M0FP2161476577143_2dalt16admetric_2dguard14overview__jsonN3numS2054(row, revenue_col);
              attributed = attributed + rev;
              let found = false;
              let j = 0;
              while (true) {
                if (j < platform_revenue.len) {
                  const _bind$4 = j;
                  if (_bind$4 < 0 || _bind$4 >= platform_revenue.len) {
                    $panic();
                  }
                  if (platform_revenue.buf[_bind$4]._0 === platform) {
                    const _bind$5 = j;
                    const _bind$6 = j;
                    if (_bind$6 < 0 || _bind$6 >= platform_revenue.len) {
                      $panic();
                    }
                    const _bind$7 = { _0: platform, _1: platform_revenue.buf[_bind$6]._1 + rev };
                    if (_bind$5 < 0 || _bind$5 >= platform_revenue.len) {
                      $panic();
                    }
                    platform_revenue.buf[_bind$5] = _bind$7;
                    found = true;
                  }
                  j = j + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              if (!found) {
                _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(platform_revenue, { _0: platform, _1: rev });
              }
            }
          }
          i = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (!first_currency) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
      }
      first_currency = false;
      const _p$8 = "{\"currency\":";
      out.val = `${out.val}${_p$8}`;
      const _p$9 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(currency);
      out.val = `${out.val}${_p$9}`;
      const _p$10 = ",\"ad_spend\":";
      out.val = `${out.val}${_p$10}`;
      const _p$11 = _M0FP2161476577143_2dalt16admetric_2dguard14format__number(ad_spend);
      out.val = `${out.val}${_p$11}`;
      const _p$12 = ",\"attributed_revenue\":";
      out.val = `${out.val}${_p$12}`;
      const _p$13 = _M0FP2161476577143_2dalt16admetric_2dguard14format__number(attributed);
      out.val = `${out.val}${_p$13}`;
      const _p$14 = ",\"attributed_by_platform\":[";
      out.val = `${out.val}${_p$14}`;
      let first_platform = true;
      const _bind$3 = platform_revenue.len;
      const _bind$4 = platform_revenue.buf;
      let _tmp$4 = 0;
      while (true) {
        const _$2 = _tmp$4;
        if (_$2 < _bind$3) {
          const _foreach_element = _bind$4[_$2];
          const _platform = _foreach_element._0;
          const _rev = _foreach_element._1;
          if (!first_platform) {
            _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
          }
          first_platform = false;
          const _p$15 = "{\"platform\":";
          out.val = `${out.val}${_p$15}`;
          const _p$16 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(_platform);
          out.val = `${out.val}${_p$16}`;
          const _p$17 = ",\"revenue\":";
          out.val = `${out.val}${_p$17}`;
          const _p$18 = _M0FP2161476577143_2dalt16admetric_2dguard14format__number(_rev);
          out.val = `${out.val}${_p$18}`;
          _M0IPB13StringBuilderPB6Logger11write__char(out, 125);
          _tmp$4 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$15 = "],\"store_sales\":";
      out.val = `${out.val}${_p$15}`;
      const _p$16 = has_store ? _M0FP2161476577143_2dalt16admetric_2dguard14format__number(store_sales) : "null";
      out.val = `${out.val}${_p$16}`;
      const _p$17 = ",\"mer\":";
      out.val = `${out.val}${_p$17}`;
      const _p$18 = has_store && ad_spend > 0 ? _M0FP2161476577143_2dalt16admetric_2dguard14format__number(store_sales / ad_spend) : "null";
      out.val = `${out.val}${_p$18}`;
      _M0IPB13StringBuilderPB6Logger11write__char(out, 125);
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$8 = "],\"note\":\"平台归因收入分平台展示、可能重复归因，不直接合计冒充总收入；MER=店铺实际销售额/总广告花费（同币种），无店铺数据时无法计算 MER\"}";
  out.val = `${out.val}${_p$8}`;
  return out.val;
}
function _M0FP2161476577143_2dalt16admetric_2dguard24analyze__canonical__json(canonical_in, target_cpa, target_roas) {
  const _bind = _M0FP2161476577143_2dalt16admetric_2dguard17dedupe__canonical(canonical_in);
  const _canonical = _bind._0;
  const _dedupe_json = _bind._1;
  const insights = _M0FP2161476577143_2dalt16admetric_2dguard28insights__csv__with__targets(_canonical, target_cpa, target_roas);
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"overview\":";
  out.val = `${out.val}${_p}`;
  const _p$2 = _M0FP2161476577143_2dalt16admetric_2dguard14overview__json(_canonical);
  out.val = `${out.val}${_p$2}`;
  const _p$3 = ",\"dedupe\":";
  out.val = `${out.val}${_p$3}`;
  out.val = `${out.val}${_dedupe_json}`;
  const _p$4 = ",\"targets\":{\"target_cpa\":";
  out.val = `${out.val}${_p$4}`;
  const _p$5 = _M0FP2161476577143_2dalt16admetric_2dguard14format__number(target_cpa);
  out.val = `${out.val}${_p$5}`;
  const _p$6 = ",\"target_roas\":";
  out.val = `${out.val}${_p$6}`;
  const _p$7 = _M0FP2161476577143_2dalt16admetric_2dguard14format__number(target_roas);
  out.val = `${out.val}${_p$7}`;
  const _p$8 = "},\"insights\":{\"data\":";
  out.val = `${out.val}${_p$8}`;
  const _p$9 = _M0FP2161476577143_2dalt16admetric_2dguard18insights__to__json(insights);
  out.val = `${out.val}${_p$9}`;
  const _p$10 = ",\"alerts_markdown\":";
  out.val = `${out.val}${_p$10}`;
  const _p$11 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(_M0FP2161476577143_2dalt16admetric_2dguard20alerts__to__markdown(insights));
  out.val = `${out.val}${_p$11}`;
  const _p$12 = ",\"ranking_markdown\":";
  out.val = `${out.val}${_p$12}`;
  const _p$13 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(_M0FP2161476577143_2dalt16admetric_2dguard21ranking__to__markdown(insights));
  out.val = `${out.val}${_p$13}`;
  const _p$14 = "},\"validation\":";
  out.val = `${out.val}${_p$14}`;
  const _p$15 = _M0FP2161476577143_2dalt16admetric_2dguard16report__to__json(_M0FP2161476577143_2dalt16admetric_2dguard21validate__csv_2einner(_canonical, 0.01));
  out.val = `${out.val}${_p$15}`;
  const _p$16 = ",\"summaries\":{";
  out.val = `${out.val}${_p$16}`;
  let granularities_buf = [0, 1, 2, 3];
  let granularities_len = 4;
  let first = true;
  const _bind$2 = granularities_len;
  const _bind$3 = granularities_buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const granularity = _bind$3[_];
      if (!first) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
      }
      first = false;
      const summary = _M0FP2161476577143_2dalt16admetric_2dguard14summarize__csv(_canonical, granularity);
      const _p$17 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(_M0FP2161476577143_2dalt16admetric_2dguard17granularity__name(granularity));
      out.val = `${out.val}${_p$17}`;
      const _p$18 = ":{\"data\":";
      out.val = `${out.val}${_p$18}`;
      const _p$19 = _M0FP2161476577143_2dalt16admetric_2dguard17summary__to__json(summary);
      out.val = `${out.val}${_p$19}`;
      const _p$20 = ",\"markdown\":";
      out.val = `${out.val}${_p$20}`;
      const _p$21 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(_M0FP2161476577143_2dalt16admetric_2dguard21summary__to__markdown(summary));
      out.val = `${out.val}${_p$21}`;
      _M0IPB13StringBuilderPB6Logger11write__char(out, 125);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$17 = "}}";
  out.val = `${out.val}${_p$17}`;
  return out.val;
}
function _M0FP2161476577143_2dalt16admetric_2dguard33analyze__csv__json__with__targets(input, target_cpa, target_roas) {
  return _M0FP2161476577143_2dalt16admetric_2dguard24analyze__canonical__json(_M0FP2161476577143_2dalt16admetric_2dguard14normalize__csv(input), target_cpa, target_roas);
}
function _M0FP2161476577143_2dalt16admetric_2dguard13slice__string(chars, start, end) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let i = start;
  while (true) {
    if (i < end) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _M0IPB13StringBuilderPB6Logger11write__char(out, chars.buf[_bind]);
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out.val;
}
function _M0FP2161476577143_2dalt16admetric_2dguard13split__joined(joined) {
  const parts = new _M0TPB5ArrayGsE([], 0);
  const chars = _M0MPC16string6String9to__array(joined);
  const sep = _M0MPC16string6String9to__array(_M0FP2161476577143_2dalt16admetric_2dguard13split__joinedN9separatorS2133);
  let start = 0;
  let i = 0;
  while (true) {
    if ((i + sep.len | 0) <= chars.len) {
      let matched = true;
      let j = 0;
      while (true) {
        if (j < sep.len) {
          const _bind = i + j | 0;
          if (_bind < 0 || _bind >= chars.len) {
            $panic();
          }
          const _tmp = chars.buf[_bind];
          const _bind$2 = j;
          if (_bind$2 < 0 || _bind$2 >= sep.len) {
            $panic();
          }
          if (_tmp !== sep.buf[_bind$2]) {
            matched = false;
          }
          j = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (matched) {
        _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(parts, _M0FP2161476577143_2dalt16admetric_2dguard13slice__string(chars, start, i));
        i = i + sep.len | 0;
        start = i;
      } else {
        i = i + 1 | 0;
      }
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(parts, _M0FP2161476577143_2dalt16admetric_2dguard13slice__string(chars, start, chars.len));
  const _p = new _M0TPB5ArrayGsE([], 0);
  const _p$2 = parts.len;
  const _p$3 = parts.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0FP2161476577143_2dalt16admetric_2dguard11trim__field(_p$5);
      const _p$7 = "";
      if (!(_p$6 === _p$7)) {
        _M0MPC15array5Array4pushGRP2161476577143_2dalt16admetric_2dguard5AlertE(_p, _p$5);
      }
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      return _p;
    }
  }
}
function _M0FP2161476577143_2dalt16admetric_2dguard34analyze__csvs__json__with__targets(joined, target_cpa, target_roas) {
  const parts = _M0FP2161476577143_2dalt16admetric_2dguard13split__joined(joined);
  if (parts.len <= 1) {
    return _M0FP2161476577143_2dalt16admetric_2dguard33analyze__csv__json__with__targets(joined, target_cpa, target_roas);
  }
  return _M0FP2161476577143_2dalt16admetric_2dguard24analyze__canonical__json(_M0FP2161476577143_2dalt16admetric_2dguard11merge__csvs(parts), target_cpa, target_roas);
}
function _M0FP2161476577143_2dalt16admetric_2dguard19analyze__csvs__json(joined) {
  return _M0FP2161476577143_2dalt16admetric_2dguard34analyze__csvs__json__with__targets(joined, 0, 0);
}
(() => {
  _M0FP4161476577143_2dalt16admetric_2dguard3cmd3web17register__analyze((csv) => _M0FP2161476577143_2dalt16admetric_2dguard19analyze__csvs__json(csv));
  _M0FP4161476577143_2dalt16admetric_2dguard3cmd3web26register__analyze__targets((csv, cpa, roas) => _M0FP2161476577143_2dalt16admetric_2dguard34analyze__csvs__json__with__targets(csv, cpa, roas));
})();
