# AdMetric Guard

广告投放 CSV 数据质检库（MoonBit 实现，零外部依赖）。

读入广告平台导出的 CSV 报表，自动重算 CTR、CPC、CPM、ROAS 并与报表原值逐行比对，标出偏差超容差的行，同时检查必填字段缺失、负数、展示为 0 却有点击、日期重复与断档，输出结构化 JSON 质检报告。只报告、不改数。

## 为什么做这个

投流岗每天对报表：平台导出数据偶尔口径不一致、有空值、重复行、日期断档，人工逐行核对慢且容易漏。这个库把核对规则写成可测试的代码，一次跑完整个报表。

## 功能

- **CSV 解析**：手写状态机，支持带引号字段、字段内逗号/换行、`""` 转义、UTF-8 BOM、空行跳过、CRLF。
- **指标重算**：CTR = 点击/展示，CPC = 花费/点击，CPM = 花费/展示×1000，ROAS = 收入/花费；与报表原值按相对容差（默认 1%）比对。数字解析兼容 `1,234`、`2.5%`、空格填充、科学计数法。
- **异常标记**：必填列/值缺失、非数字、负数、展示 0 却有点击、指标对不上、日期重复、日期断档、日期格式错误。每条异常带 CSV 行号（表头为第 1 行）。
- **输出**：JSON 报告（总行数、异常行号、类型、原值 vs 重算值）+ 终端摘要。

不做：平台 API 对接、图表看板、多币种换算、自动改数。

## 输入格式

表头（别名 in brackets）：`date` [day]、`impressions` [impr]、`clicks`、`spend` [cost] 必填；`revenue` 可选；`ctr`/`cpc`/`cpm`/`roas` 为报表原值列，有则比对。日期格式 `YYYY-MM-DD`。示例见 [examples/sample.csv](examples/sample.csv)。

## 运行示例

```bash
moon run cmd/main
```

输出（对内置示例数据的质检结果，与 examples/sample.csv 相同）：

```text
checked 3 rows, 5 issue(s)
row 3 [metric_mismatch] ctr reported 2.4% but recomputed 0.02
row 4 [date_gap] gap of 2 days since previous row
row 4 [clicks_without_impressions] clicks reported with zero impressions
row 4 [metric_mismatch] ctr reported but denominator is zero
row 4 [metric_mismatch] cpm reported but denominator is zero
{"total_rows":3,"issue_count":5,"issues":[{"row":3,"kind":"metric_mismatch","field":"ctr","reported":"2.4%","computed":"0.02","message":"ctr reported 2.4% but recomputed 0.02"},{"row":4,"kind":"date_gap","field":"date","reported":"2026-12-04","computed":"","message":"gap of 2 days since previous row"},{"row":4,"kind":"clicks_without_impressions","field":"clicks","reported":"12","computed":"","message":"clicks reported with zero impressions"},{"row":4,"kind":"metric_mismatch","field":"ctr","reported":"0%","computed":"","message":"ctr reported but denominator is zero"},{"row":4,"kind":"metric_mismatch","field":"cpm","reported":"0","computed":"","message":"cpm reported but denominator is zero"}]}
```

## 作为库使用

```moonbit
let report = @lib.validate_csv(csv_text)              // 默认容差 1%
let strict = @lib.validate_csv(csv_text, tolerance=0.001)
println(@lib.report_summary(report))                  // 人读摘要
println(@lib.report_to_json(report))                  // 机器读 JSON
```

## 测试

```bash
moon test
```

覆盖 CSV 解析（引号/BOM/CRLF/空字段）、指标重算与容差、数字格式、异常规则（缺失/负数/不可能行/日期重复与断档）、JSON 结构与转义。

## 许可证

MIT，见 [LICENSE](LICENSE)。
