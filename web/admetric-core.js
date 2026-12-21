// AdMetric Guard core, compiled from MoonBit (cmd/web) with: moon build --target js --release cmd/web
// Do not edit by hand; regenerate with web/build.sh. Registers globalThis.__admetricAnalyze(csvText) -> JSON string.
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
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
var _M0FPB21int64__to__string__js = (num, radix) => BigInt.asIntN(64, num).toString(radix);
function _M0TPB5ArrayGcE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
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
function _M0TP2161476577143_2dalt16admetric_2dguard12GroupSummary(param0, param1, param2, param3, param4, param5) {
  this.period = param0;
  this.group = param1;
  this.impressions = param2;
  this.clicks = param3;
  this.spend = param4;
  this.revenue = param5;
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
var _M0FP4161476577143_2dalt16admetric_2dguard3cmd3web17register__analyze = (f) => { globalThis.__admetricAnalyze = f; };
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0FP2161476577143_2dalt16admetric_2dguard21validate__csv_2einnerN6recordS503 = new _M0TP2161476577143_2dalt16admetric_2dguard5Issue(1, "empty_file", "", "", "", "CSV has no rows");
var _M0FP2161476577143_2dalt16admetric_2dguard21validate__csv_2einnerN6constrS504 = new _M0DTPC16option6OptionGdE4Some(0);
var _M0FP2161476577143_2dalt16admetric_2dguard14summarize__csvN6recordS617 = new _M0TP2161476577143_2dalt16admetric_2dguard5Issue(1, "missing_column", "campaign", "", "", "no campaign/ad group column; all rows grouped together");
var _M0FP2161476577143_2dalt16admetric_2dguard14summarize__csvN6constrS618 = new _M0DTPC16option6OptionGdE4Some(0);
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
function _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGsE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPB5ArrayGsEEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGsE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGsE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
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
function _M0MPB18UninitializedArray23make__and__blit_2einnerGsE(src, allocate_len, len, src_offset, dst_offset) {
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
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGsE(src, allocate_len, src_offset, dst_offset, len);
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
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPC15int645Int6418to__string_2einner(self, radix) {
  return _M0FPB21int64__to__string__js(self, radix);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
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
function _M0MPC15array5Array8capacityGcE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGsE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGcE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGsE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGsE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGcE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGcE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGcE(self, new_cap);
}
function _M0MPC15array5Array7reallocGsE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGsE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGsE(self, new_cap);
}
function _M0MPC15array5Array4pushGcE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGcE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGsE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGsE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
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
function _M0MPC15array5Array20unsafe__make__uninitGsE(len) {
  return new _M0TPB5ArrayGsE(new Array(len), len);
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
function _M0FP2161476577143_2dalt16admetric_2dguard20is__digit__or__comma(c) {
  return c >= 48 && c <= 57 || c === 44;
}
function _M0FP2161476577143_2dalt16admetric_2dguard13parse__number(raw) {
  const chars = _M0MPC16string6String9to__array(_M0FP2161476577143_2dalt16admetric_2dguard11trim__field(raw));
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
  const col = _M0FP2161476577143_2dalt16admetric_2dguard13column__index(headers, new _M0TPB5ArrayGsE([name], 1));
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
        _M0MPC15array5Array4pushGsE(issues, new _M0TP2161476577143_2dalt16admetric_2dguard5Issue(row_no, "metric_mismatch", name, text, _M0FP2161476577143_2dalt16admetric_2dguard14format__number(_expected), `${name} reported ${text} but recomputed ${_M0FP2161476577143_2dalt16admetric_2dguard14format__number(_expected)}`));
        return;
      } else {
        return;
      }
    } else {
      _M0MPC15array5Array4pushGsE(issues, new _M0TP2161476577143_2dalt16admetric_2dguard5Issue(row_no, "metric_mismatch", name, text, "", `${name} reported but denominator is zero`));
      return;
    }
  } else {
    return;
  }
}
function _M0FP2161476577143_2dalt16admetric_2dguard16compute__metrics(impressions, clicks, spend, revenue) {
  return new _M0TP2161476577143_2dalt16admetric_2dguard7Metrics(impressions > 0 ? new _M0DTPC16option6OptionGdE4Some(clicks / impressions) : _M0DTPC16option6OptionGdE4None__, clicks > 0 ? new _M0DTPC16option6OptionGdE4Some(spend / clicks) : _M0DTPC16option6OptionGdE4None__, impressions > 0 ? new _M0DTPC16option6OptionGdE4Some(spend / impressions * 1000) : _M0DTPC16option6OptionGdE4None__, spend > 0 ? new _M0DTPC16option6OptionGdE4Some(revenue / spend) : _M0DTPC16option6OptionGdE4None__);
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
function _M0FP2161476577143_2dalt16admetric_2dguard14missing__value(row_no, field) {
  return new _M0TP2161476577143_2dalt16admetric_2dguard5Issue(row_no, "missing_value", field, "", "", `required field '${field}' is empty`);
}
function _M0FP2161476577143_2dalt16admetric_2dguard13numeric__cell(row, col, field, row_no, issues) {
  if (col < 0) {
    return _M0DTPC16option6OptionGdE4None__;
  }
  const text = _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, col);
  if (text === "") {
    _M0MPC15array5Array4pushGsE(issues, _M0FP2161476577143_2dalt16admetric_2dguard14missing__value(row_no, field));
    return _M0DTPC16option6OptionGdE4None__;
  }
  const _bind = _M0FP2161476577143_2dalt16admetric_2dguard13parse__number(text);
  if (_bind.$tag === 1) {
    const _Some = _bind;
    const _value = _Some._0;
    if (_value < 0) {
      _M0MPC15array5Array4pushGsE(issues, new _M0TP2161476577143_2dalt16admetric_2dguard5Issue(row_no, "negative_value", field, text, "", `${field} must not be negative`));
    }
    return new _M0DTPC16option6OptionGdE4Some(_value);
  } else {
    _M0MPC15array5Array4pushGsE(issues, new _M0TP2161476577143_2dalt16admetric_2dguard5Issue(row_no, "invalid_number", field, text, "", `${field} is not a number`));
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
            _M0MPC15array5Array4pushGsE(row, field.val);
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
                _M0MPC15array5Array4pushGsE(row, field.val);
                _M0MPC15array5Array4pushGsE(rows, row);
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
    _M0MPC15array5Array4pushGsE(row, field.val);
    _M0MPC15array5Array4pushGsE(rows, row);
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
        _M0MPC15array5Array4pushGsE(parts, current.val);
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
  _M0MPC15array5Array4pushGsE(parts, current.val);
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
    _M0MPC15array5Array4pushGsE(issues, _M0FP2161476577143_2dalt16admetric_2dguard21validate__csv_2einnerN6recordS503);
    return new _M0TP2161476577143_2dalt16admetric_2dguard6Report(0, issues);
  }
  if (0 >= rows.len) {
    $panic();
  }
  const _p = rows.buf[0];
  const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGsE(_p.len);
  const _p$3 = _p.len;
  const _p$4 = _p.buf;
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
  const headers = _p$2;
  const date_col = _M0FP2161476577143_2dalt16admetric_2dguard13column__index(headers, new _M0TPB5ArrayGsE(["date", "day", "日期"], 3));
  const impressions_col = _M0FP2161476577143_2dalt16admetric_2dguard13column__index(headers, new _M0TPB5ArrayGsE(["impressions", "impr", "展示", "展示量"], 4));
  const clicks_col = _M0FP2161476577143_2dalt16admetric_2dguard13column__index(headers, new _M0TPB5ArrayGsE(["clicks", "点击", "点击量"], 3));
  const spend_col = _M0FP2161476577143_2dalt16admetric_2dguard13column__index(headers, new _M0TPB5ArrayGsE(["spend", "cost", "花费", "消耗"], 4));
  const revenue_col = _M0FP2161476577143_2dalt16admetric_2dguard13column__index(headers, new _M0TPB5ArrayGsE(["revenue", "收入", "转化价值"], 3));
  let required_buf = [{ _0: "date", _1: date_col }, { _0: "impressions", _1: impressions_col }, { _0: "clicks", _1: clicks_col }, { _0: "spend", _1: spend_col }];
  let required_len = 4;
  const _bind = required_len;
  const _bind$2 = required_buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind) {
      const _foreach_element = _bind$2[_];
      const _name = _foreach_element._0;
      const _col = _foreach_element._1;
      if (_col < 0) {
        _M0MPC15array5Array4pushGsE(issues, new _M0TP2161476577143_2dalt16admetric_2dguard5Issue(1, "missing_column", _name, "", "", `required column '${_name}' not found in header`));
      }
      _tmp$2 = _ + 1 | 0;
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
          _M0MPC15array5Array4pushGsE(issues, _M0FP2161476577143_2dalt16admetric_2dguard14missing__value(row_no, "date"));
        } else {
          if (_M0MPC15array5Array8containsGsE(seen_dates, date_text)) {
            _M0MPC15array5Array4pushGsE(issues, new _M0TP2161476577143_2dalt16admetric_2dguard5Issue(row_no, "duplicate_date", "date", date_text, "", `date ${date_text} appears more than once`));
          } else {
            _M0MPC15array5Array4pushGsE(seen_dates, date_text);
          }
          const _bind$4 = _M0FP2161476577143_2dalt16admetric_2dguard11parse__date(date_text);
          if (_bind$4 === undefined) {
            _M0MPC15array5Array4pushGsE(issues, new _M0TP2161476577143_2dalt16admetric_2dguard5Issue(row_no, "invalid_date", "date", date_text, "", "date is not in YYYY-MM-DD format"));
          } else {
            const _Some = _bind$4;
            const _day = _Some;
            const _bind$5 = previous_day;
            if (_bind$5 === undefined) {
            } else {
              const _Some$2 = _bind$5;
              const _prev = _Some$2;
              if ((_day - _prev | 0) > 1) {
                _M0MPC15array5Array4pushGsE(issues, new _M0TP2161476577143_2dalt16admetric_2dguard5Issue(row_no, "date_gap", "date", date_text, "", `gap of ${_M0MPC13int3Int18to__string_2einner(_day - _prev | 0, 10)} days since previous row`));
              }
            }
            previous_day = _day;
          }
        }
      }
      const impressions = _M0FP2161476577143_2dalt16admetric_2dguard13numeric__cell(row, impressions_col, "impressions", row_no, issues);
      const clicks = _M0FP2161476577143_2dalt16admetric_2dguard13numeric__cell(row, clicks_col, "clicks", row_no, issues);
      const spend = _M0FP2161476577143_2dalt16admetric_2dguard13numeric__cell(row, spend_col, "spend", row_no, issues);
      const revenue = revenue_col >= 0 ? _M0FP2161476577143_2dalt16admetric_2dguard13numeric__cell(row, revenue_col, "revenue", row_no, issues) : _M0FP2161476577143_2dalt16admetric_2dguard21validate__csv_2einnerN6constrS504;
      if (impressions.$tag === 1) {
        const _Some = impressions;
        const _imp = _Some._0;
        if (clicks.$tag === 1) {
          const _Some$2 = clicks;
          const _clk = _Some$2._0;
          if (_imp === 0 && _clk > 0) {
            _M0MPC15array5Array4pushGsE(issues, new _M0TP2161476577143_2dalt16admetric_2dguard5Issue(row_no, "clicks_without_impressions", "clicks", _M0FP2161476577143_2dalt16admetric_2dguard4cell(row, clicks_col), "", "clicks reported with zero impressions"));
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
function _M0FP2161476577143_2dalt16admetric_2dguard12find__bucket(groups, period, group) {
  const _bind = groups.len;
  const _bind$2 = groups.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const bucket = _bind$2[_];
      if (bucket.period === period && bucket.group === group) {
        return bucket;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const bucket = new _M0TP2161476577143_2dalt16admetric_2dguard12GroupSummary(period, group, 0, 0, 0, 0);
  _M0MPC15array5Array4pushGsE(groups, bucket);
  return bucket;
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
        _M0MPC15array5Array4pushGsE(issues, issue);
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
  const _p = rows.buf[0];
  const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGsE(_p.len);
  const _p$3 = _p.len;
  const _p$4 = _p.buf;
  let _tmp$2 = 0;
  while (true) {
    const _p$5 = _tmp$2;
    if (_p$5 < _p$3) {
      const _p$6 = _p$4[_p$5];
      const _p$7 = _M0FP2161476577143_2dalt16admetric_2dguard5lower(_M0FP2161476577143_2dalt16admetric_2dguard11trim__field(_p$6));
      _p$2.buf[_p$5] = _p$7;
      _tmp$2 = _p$5 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const headers = _p$2;
  const date_col = _M0FP2161476577143_2dalt16admetric_2dguard13column__index(headers, new _M0TPB5ArrayGsE(["date", "day", "日期"], 3));
  const group_col = _M0FP2161476577143_2dalt16admetric_2dguard13column__index(headers, new _M0TPB5ArrayGsE(["campaign", "campaign_name", "ad_group", "adgroup", "ad_group_name", "group", "广告组", "广告组名称", "广告系列", "系列名称"], 10));
  const impressions_col = _M0FP2161476577143_2dalt16admetric_2dguard13column__index(headers, new _M0TPB5ArrayGsE(["impressions", "impr", "展示", "展示量"], 4));
  const clicks_col = _M0FP2161476577143_2dalt16admetric_2dguard13column__index(headers, new _M0TPB5ArrayGsE(["clicks", "点击", "点击量"], 3));
  const spend_col = _M0FP2161476577143_2dalt16admetric_2dguard13column__index(headers, new _M0TPB5ArrayGsE(["spend", "cost", "花费", "消耗"], 4));
  const revenue_col = _M0FP2161476577143_2dalt16admetric_2dguard13column__index(headers, new _M0TPB5ArrayGsE(["revenue", "收入", "转化价值"], 3));
  if (group_col < 0) {
    _M0MPC15array5Array4pushGsE(issues, _M0FP2161476577143_2dalt16admetric_2dguard14summarize__csvN6recordS617);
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
          _M0MPC15array5Array4pushGsE(issues, _M0FP2161476577143_2dalt16admetric_2dguard14missing__value(row_no, "campaign"));
          group_name = "未命名广告组";
        } else {
          group_name = name;
        }
      }
      const impressions = _M0FP2161476577143_2dalt16admetric_2dguard14usable__number(row, impressions_col);
      const clicks = _M0FP2161476577143_2dalt16admetric_2dguard14usable__number(row, clicks_col);
      const spend = _M0FP2161476577143_2dalt16admetric_2dguard14usable__number(row, spend_col);
      const revenue = revenue_col < 0 ? _M0FP2161476577143_2dalt16admetric_2dguard14summarize__csvN6constrS618 : _M0FP2161476577143_2dalt16admetric_2dguard14usable__number(row, revenue_col);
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
                        _M0MPC15array5Array4pushGsE(issues, new _M0TP2161476577143_2dalt16admetric_2dguard5Issue(row_no, "duplicate_group_date", "date", date_text, "", `group '${group_name}' has more than one row on ${date_text}`));
                      } else {
                        _M0MPC15array5Array4pushGsE(seen_group_dates, group_date);
                      }
                      const bucket = _M0FP2161476577143_2dalt16admetric_2dguard12find__bucket(groups, _period_key, group_name);
                      bucket.impressions = bucket.impressions + _imp;
                      bucket.clicks = bucket.clicks + _clk;
                      bucket.spend = bucket.spend + _sp;
                      bucket.revenue = bucket.revenue + _rev;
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
  let total_imp = 0;
  let total_clk = 0;
  let total_sp = 0;
  let total_rev = 0;
  const _bind = report.groups;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const group = _bind$3[_];
      total_imp = total_imp + group.impressions;
      total_clk = total_clk + group.clicks;
      total_sp = total_sp + group.spend;
      total_rev = total_rev + group.revenue;
      const _p$3 = _M0FP2161476577143_2dalt16admetric_2dguard13markdown__row(group.period, group.group, group);
      out.val = `${out.val}${_p$3}`;
      _M0IPB13StringBuilderPB6Logger11write__char(out, 10);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const total = new _M0TP2161476577143_2dalt16admetric_2dguard12GroupSummary("合计", "", total_imp, total_clk, total_sp, total_rev);
  const _p$3 = _M0FP2161476577143_2dalt16admetric_2dguard13markdown__row("合计", "", total);
  out.val = `${out.val}${_p$3}`;
  if (report.skipped_rows > 0) {
    const _p$4 = `\n\n质检提示：${_M0MPC13int3Int18to__string_2einner(report.skipped_rows, 10)} 行数据有问题，未计入汇总（详见下方问题行）。`;
    out.val = `${out.val}${_p$4}`;
  }
  if (report.issues.len > 0) {
    const _p$4 = "\n\n问题行：";
    out.val = `${out.val}${_p$4}`;
    const _bind$4 = report.issues;
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$5) {
        const issue = _bind$6[_];
        const _p$5 = `\n- 第 ${_M0MPC13int3Int18to__string_2einner(issue.row, 10)} 行 [${issue.kind}] ${issue.message}`;
        out.val = `${out.val}${_p$5}`;
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  } else {
    const _p$4 = "\n\n质检：未发现问题行。";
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
      const _p$18 = ",\"ctr\":";
      out.val = `${out.val}${_p$18}`;
      const _p$19 = _M0FP2161476577143_2dalt16admetric_2dguard12json__metric(metrics.ctr);
      out.val = `${out.val}${_p$19}`;
      const _p$20 = ",\"cpc\":";
      out.val = `${out.val}${_p$20}`;
      const _p$21 = _M0FP2161476577143_2dalt16admetric_2dguard12json__metric(metrics.cpc);
      out.val = `${out.val}${_p$21}`;
      const _p$22 = ",\"cpm\":";
      out.val = `${out.val}${_p$22}`;
      const _p$23 = _M0FP2161476577143_2dalt16admetric_2dguard12json__metric(metrics.cpm);
      out.val = `${out.val}${_p$23}`;
      const _p$24 = ",\"roas\":";
      out.val = `${out.val}${_p$24}`;
      const _p$25 = _M0FP2161476577143_2dalt16admetric_2dguard12json__metric(metrics.roas);
      out.val = `${out.val}${_p$25}`;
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
function _M0FP2161476577143_2dalt16admetric_2dguard18analyze__csv__json(input) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"validation\":";
  out.val = `${out.val}${_p}`;
  const _p$2 = _M0FP2161476577143_2dalt16admetric_2dguard16report__to__json(_M0FP2161476577143_2dalt16admetric_2dguard21validate__csv_2einner(input, 0.01));
  out.val = `${out.val}${_p$2}`;
  const _p$3 = ",\"summaries\":{";
  out.val = `${out.val}${_p$3}`;
  let granularities_buf = [0, 1, 2, 3];
  let granularities_len = 4;
  let first = true;
  const _bind = granularities_len;
  const _bind$2 = granularities_buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const granularity = _bind$2[_];
      if (!first) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
      }
      first = false;
      const summary = _M0FP2161476577143_2dalt16admetric_2dguard14summarize__csv(input, granularity);
      const _p$4 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(_M0FP2161476577143_2dalt16admetric_2dguard17granularity__name(granularity));
      out.val = `${out.val}${_p$4}`;
      const _p$5 = ":{\"data\":";
      out.val = `${out.val}${_p$5}`;
      const _p$6 = _M0FP2161476577143_2dalt16admetric_2dguard17summary__to__json(summary);
      out.val = `${out.val}${_p$6}`;
      const _p$7 = ",\"markdown\":";
      out.val = `${out.val}${_p$7}`;
      const _p$8 = _M0FP2161476577143_2dalt16admetric_2dguard12json__string(_M0FP2161476577143_2dalt16admetric_2dguard21summary__to__markdown(summary));
      out.val = `${out.val}${_p$8}`;
      _M0IPB13StringBuilderPB6Logger11write__char(out, 125);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$4 = "}}";
  out.val = `${out.val}${_p$4}`;
  return out.val;
}
(() => {
  _M0FP4161476577143_2dalt16admetric_2dguard3cmd3web17register__analyze((csv) => _M0FP2161476577143_2dalt16admetric_2dguard18analyze__csv__json(csv));
})();
