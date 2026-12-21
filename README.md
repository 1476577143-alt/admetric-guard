# AdMetric Guard

广告报表自动对数 + 周期汇总工具（MoonBit 实现，零外部依赖）。

两件事：

1. **对数挑错**：读入广告平台导出的 CSV 报表，自动重算点击率、每次点击成本、千次展示成本、收入回报并与报表原值逐行比对，标出对不上的行，同时检查必填字段缺失、负数、展示为 0 却有点击、日期重复与断档，输出结构化 JSON 质检报告。只报告、不改数。
2. **周期汇总**：把一周/一月/一季/一年的报表按广告组汇总展示、点击、花费、收入，指标按汇总后的总数重算（不是把每天的比率平均），输出能直接贴进周报、月报、季报、年报的 Markdown 表格，外加 JSON。汇总前先跑质检：空值、负数、展示 0 有点击这类问题行不计入汇总，单独列出来提示，不让脏数据悄悄污染报表。

## 为什么做这个

投流岗每天对报表、每周拼周报：平台导出数据偶尔口径不一致、有空值、重复行、日期断档，人工逐行核对慢且容易漏；汇总时还要自己按广告组加总、算比率。这个库把核对和汇总规则写成可测试的代码，一次跑完整个报表。

## 功能

- **CSV 解析**：手写状态机，支持带引号字段、字段内逗号/换行、`""` 转义、UTF-8 BOM、空行跳过、CRLF。
- **指标重算**：CTR = 点击/展示，CPC = 花费/点击，CPM = 花费/展示×1000，ROAS = 收入/花费；与报表原值按相对容差（默认 1%）比对。数字解析兼容 `1,234`、`2.5%`、空格填充、科学计数法。
- **异常标记**：必填列/值缺失、非数字、负数、展示 0 却有点击、指标对不上、日期重复、日期断档、日期格式错误。每条异常带 CSV 行号（表头为第 1 行）。
- **周期汇总**：`Week`（周一为一周之始）/ `Month` / `Quarter` / `Year` 四种粒度，按广告组汇总；跨周、跨月、跨季度、跨年自动分桶（跨年同一周不拆开）。广告组列兼容 `campaign` / `ad_group` / `广告组` 等常见列名，数值列兼容中英文表头。问题行跳过并计数，同一广告组同一天重复行单独标记。
- **输出**：质检 JSON + 终端摘要；汇总 Markdown 表格（含合计行和问题行提示）+ JSON。

不做：平台 API 对接、图表看板、多币种换算、自动改数。

## 网页版（拖文件即出表）

不用装任何东西：浏览器打开 [web/index.html](web/index.html)，把广告平台导出的 CSV 拖进去（或点击选择文件、粘贴报表文本），立刻出质检问题行 + 周报 / 月报 / 季报 / 年报四张汇总表。每张表两个复制按钮：**复制 Markdown**（贴文档/周报）和**复制表格**（制表符分隔，贴飞书表格 / Excel 直接分列）。全程在本地浏览器处理，文件不上传。手机浏览器也能用。页面上有「用示例数据试一下」，点一下就能看到效果。

网页跑的不是另一套逻辑：核心 MoonBit 代码经 JS 后端编译（`moon build --target js --release cmd/web`）生成 `web/admetric-core.js`，页面调用其中的 `analyze_csv_json`，与库和命令行示例完全同一套质检与汇总规则。改了核心后运行 `web/build.sh` 重新生成。

示例数据拖入后的周报汇总（双只款有一天展示为空，被质检拦下未计入）：

| 时间段 | 广告组 | 展示 | 点击 | 花费 | 收入 | 点击率 | 每次点击成本 | 千次展示成本 | 收入回报 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 2026-11-30起一周 | 单只款 | 39,000 | 995 | 343.00 | 1,416.00 | 2.55% | 0.34 | 8.79 | 4.13 |
| 2026-11-30起一周 | 双只款 | 18,000 | 395 | 180.00 | 495.00 | 2.19% | 0.46 | 10.00 | 2.75 |
| **合计** |  | **57,000** | **1,390** | **523.00** | **1,911.00** | **2.44%** | **0.38** | **9.18** | **3.65** |

质检提示：1 行数据有问题，未计入汇总（第 7 行展示为空）。

## 输入格式

表头（别名 in brackets）：`date` [day, 日期]、`impressions` [impr, 展示, 展示量]、`clicks` [点击, 点击量]、`spend` [cost, 花费, 消耗] 必填；`revenue` [收入, 转化价值] 可选；`ctr`/`cpc`/`cpm`/`roas` 为报表原值列，有则比对。汇总另需广告组列 `campaign` [campaign_name, ad_group, adgroup, ad_group_name, group, 广告组, 广告组名称, 广告系列, 系列名称]，缺失时全部行归入一组。日期格式 `YYYY-MM-DD`。示例见 [examples/sample.csv](examples/sample.csv) 与 [examples/weekly-sample.csv](examples/weekly-sample.csv)。

## 运行示例

```bash
moon run cmd/main
```

完整输出（质检示例与 examples/sample.csv 相同，汇总示例与 examples/weekly-sample.csv 相同；其中双只款 12 月 3 日展示为空，被质检拦下未计入汇总）：

```text
== 数据质检 ==
checked 3 rows, 5 issue(s)
row 3 [metric_mismatch] ctr reported 2.4% but recomputed 0.02
row 4 [date_gap] gap of 2 days since previous row
row 4 [clicks_without_impressions] clicks reported with zero impressions
row 4 [metric_mismatch] ctr reported but denominator is zero
row 4 [metric_mismatch] cpm reported but denominator is zero
{"total_rows":3,"issue_count":5,"issues":[{"row":3,"kind":"metric_mismatch","field":"ctr","reported":"2.4%","computed":"0.02","message":"ctr reported 2.4% but recomputed 0.02"},{"row":4,"kind":"date_gap","field":"date","reported":"2026-12-04","computed":"","message":"gap of 2 days since previous row"},{"row":4,"kind":"clicks_without_impressions","field":"clicks","reported":"12","computed":"","message":"clicks reported with zero impressions"},{"row":4,"kind":"metric_mismatch","field":"ctr","reported":"0%","computed":"","message":"ctr reported but denominator is zero"},{"row":4,"kind":"metric_mismatch","field":"cpm","reported":"0","computed":"","message":"cpm reported but denominator is zero"}]}

== 周报汇总 ==
| 时间段 | 广告组 | 展示 | 点击 | 花费 | 收入 | 点击率 | 每次点击成本 | 千次展示成本 | 收入回报 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 2026-11-30起一周 | 单只款 | 39000 | 995 | 343.00 | 1416.00 | 2.55% | 0.34 | 8.79 | 4.13 |
| 2026-11-30起一周 | 双只款 | 18000 | 395 | 180.00 | 495.00 | 2.19% | 0.46 | 10.00 | 2.75 |
| 合计 |  | 57000 | 1390 | 523.00 | 1911.00 | 2.44% | 0.38 | 9.18 | 3.65 |

质检提示：1 行数据有问题，未计入汇总（详见下方问题行）。

问题行：
- 第 7 行 [missing_value] required field 'impressions' is empty

== 月报汇总 ==
| 时间段 | 广告组 | 展示 | 点击 | 花费 | 收入 | 点击率 | 每次点击成本 | 千次展示成本 | 收入回报 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 2026-12 | 单只款 | 39000 | 995 | 343.00 | 1416.00 | 2.55% | 0.34 | 8.79 | 4.13 |
| 2026-12 | 双只款 | 18000 | 395 | 180.00 | 495.00 | 2.19% | 0.46 | 10.00 | 2.75 |
| 合计 |  | 57000 | 1390 | 523.00 | 1911.00 | 2.44% | 0.38 | 9.18 | 3.65 |

质检提示：1 行数据有问题，未计入汇总（详见下方问题行）。

问题行：
- 第 7 行 [missing_value] required field 'impressions' is empty

== 季报汇总 ==
| 时间段 | 广告组 | 展示 | 点击 | 花费 | 收入 | 点击率 | 每次点击成本 | 千次展示成本 | 收入回报 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 2026-Q4 | 单只款 | 39000 | 995 | 343.00 | 1416.00 | 2.55% | 0.34 | 8.79 | 4.13 |
| 2026-Q4 | 双只款 | 18000 | 395 | 180.00 | 495.00 | 2.19% | 0.46 | 10.00 | 2.75 |
| 合计 |  | 57000 | 1390 | 523.00 | 1911.00 | 2.44% | 0.38 | 9.18 | 3.65 |

质检提示：1 行数据有问题，未计入汇总（详见下方问题行）。

问题行：
- 第 7 行 [missing_value] required field 'impressions' is empty

== 年报汇总 ==
| 时间段 | 广告组 | 展示 | 点击 | 花费 | 收入 | 点击率 | 每次点击成本 | 千次展示成本 | 收入回报 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 2026 | 单只款 | 39000 | 995 | 343.00 | 1416.00 | 2.55% | 0.34 | 8.79 | 4.13 |
| 2026 | 双只款 | 18000 | 395 | 180.00 | 495.00 | 2.19% | 0.46 | 10.00 | 2.75 |
| 合计 |  | 57000 | 1390 | 523.00 | 1911.00 | 2.44% | 0.38 | 9.18 | 3.65 |

质检提示：1 行数据有问题，未计入汇总（详见下方问题行）。

问题行：
- 第 7 行 [missing_value] required field 'impressions' is empty

== 周报汇总 JSON ==
{"granularity":"week","skipped_rows":1,"groups":[{"period":"2026-11-30起一周","group":"单只款","impressions":39000,"clicks":995,"spend":343,"revenue":1416,"ctr":0.025513,"cpc":0.344724,"cpm":8.794872,"roas":4.12828},{"period":"2026-11-30起一周","group":"双只款","impressions":18000,"clicks":395,"spend":180,"revenue":495,"ctr":0.021944,"cpc":0.455696,"cpm":10,"roas":2.75}],"issue_count":1,"issues":[{"row":7,"kind":"missing_value","field":"impressions","message":"required field 'impressions' is empty"}]}
```

## 作为库使用

```moonbit
let report = @lib.validate_csv(csv_text)              // 质检，默认容差 1%
println(@lib.report_summary(report))                  // 人读摘要
println(@lib.report_to_json(report))                  // 机器读 JSON

let weekly = @lib.summarize_csv(csv_text, @lib.Week)  // 周报汇总
let monthly = @lib.summarize_csv(csv_text, @lib.Month)
let quarterly = @lib.summarize_csv(csv_text, @lib.Quarter)
let yearly = @lib.summarize_csv(csv_text, @lib.Year)
println(@lib.summary_to_markdown(weekly))             // 直接贴进周报的表格
println(@lib.summary_to_json(weekly))                 // 机器读 JSON
```

## 测试

```bash
moon test
```

26 个测试，覆盖 CSV 解析（引号/BOM/CRLF/空字段）、指标重算与容差、数字格式、异常规则（缺失/负数/不可能行/日期重复与断档）、JSON 结构与转义，以及汇总四周期：多广告组多天汇总、空值与不可能行跳过、跨周/跨月/跨季度/跨年边界、中文表头、同组同日重复标记、Markdown 表格与 JSON 输出。

## 许可证

MIT，见 [LICENSE](LICENSE)。
