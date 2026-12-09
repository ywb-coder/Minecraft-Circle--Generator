# 21 SEO Monitoring System

日期：2026-12-09  
分支：`seo-p1-structure-growth`

## 1. 当前数据接入

| 数据源 | 状态 | 已确认数据 |
|---|---|---|
| GA4 | 历史 CSV 可用 | `docs/ga/`、`optimization-report/analytics/measurement-plan.md` |
| Google Search Console | 历史 CSV/界面转录可用 | `docs/gsc/`、`optimization-report/analytics/measurement-plan.md` |
| GSC API | BLOCKED | 工作区没有服务账号或 OAuth token |
| Bing Webmaster Tools | BLOCKED | 没有 API key、导出或账号接入 |
| CrUX / PageSpeed 字段数据 | BLOCKED | 没有 CrUX API/导出 |
| GA4 API | BLOCKED | 只有导出 CSV |

## 2. 已建立的系统

目录：

- `monitoring/seo/README.md`
- `monitoring/seo/templates/gsc-normalized.csv`
- `monitoring/seo/templates/ga4-organic.csv`
- `monitoring/seo/imports/`
- `monitoring/seo/baseline/2026-12-06-observed.csv`
- `monitoring/seo/observation-pages.csv`

脚本：

- `scripts/seo-monitor.mjs`
- `npm run monitor:seo`
- `npm run monitor:seo -- --baseline`

输出：

- `optimization-report/monitoring/seo-latest.json`
- `optimization-report/monitoring/weekly-summary.md`
- `optimization-report/monitoring/seo-YYYY-MM-DD.json`

## 3. 标准数据粒度

GSC：

```text
report,date,query,page,country,language,device,clicks,impressions,ctr,position,basis,source
```

GA4：

```text
date,page,country,language,sessions,engaged_sessions,engagement_time_seconds,source
```

系统会按同一接口输出：

- query 聚合。
- landing page 聚合。
- country 聚合。
- language 聚合。
- weekly bucket。
- brand / non-brand。
- CTR 与平均位置变化。
- observation-page 分组。

## 4. 修改前基线

`monitoring/seo/baseline/2026-12-06-observed.csv` 保存了用户提供的 GSC 联表中与当前优化组相关的真实行。

基线范围：

- 10 个 landing page 行。
- 11 个 query 行。
- 合计 51 clicks / 3,345 impressions。

注意：

- 这不是整个 GSC 账户的 62 clicks / 3,909 impressions 总量。
- 这是为了观察第二、三阶段修改页而选出的可核对子集。
- Query 与 landing-page 仍然不能互相校验成同一总量。

当前输出：

- `BASELINE_ONLY`。
- 11 个 query。
- 10 个 landing page。
- CTR change：`INSUFFICIENT_HISTORY`，因为只有单一基线日期。

## 5. 优化观察组

`monitoring/seo/observation-pages.csv` 记录：

- P0 shape facts 和本地化博客修复页。
- P1 shape hubs。
- P1 title/description 目标页。
- P1 size-page breadcrumbs。

运行时会自动匹配 GSC page route，并标出对应 phase/group。

## 6. 品牌词与非品牌词

品牌规则目前只匹配：

- `circlegen`
- `pixelcircle.online`
- `pixel circle online`

没有把 `pixel circle` 和 `pixel circle generator` 自动归为品牌词，因为现有 SERP 表明它们可能指向 Google Pixel 或同名竞品。

## 7. 周报字段

- 总 clicks / impressions / CTR。
- Brand 与 non-brand。
- Query Top 20。
- Landing page Top 20。
- Country 和 language 聚合。
- 前后完整周的 CTR、position 变化。
- Observation page groups。
- GA4 organic sessions、engaged sessions、engagement time（导入后）。

## 8. 每日和每周流程

每日：

1. 有 GSC API 后自动拉取前一天数据。
2. 当前无 API，使用 GSC UI 导出并归一化后放入 `monitoring/seo/imports/`。
3. 不修改 raw export，不改历史基线。

每周：

1. 运行 `npm run monitor:seo`。
2. 保存日期化 JSON 和 Markdown。
3. 只比较完整周。
4. 检查 observation group、query/page 粒度、国家和语言。
5. 单一周变化不直接归因于 SEO 修改。

## 9. 已建立定时任务

Codex heartbeat automation：

- ID：`cc0c937b-3271-4784-8cf6-3991459d101f`
- 周期：每周一 09:00
- 行为：检查新 CSV，运行 SEO/GEO monitor，报告变化或 BLOCKED

该任务只读取本地数据；不会伪造 GSC、Bing 或 AI 平台结果。

## 10. 归因规则

第二、三阶段优化后的页面使用以下观察窗口：

- 修改前至少 7 天。
- 修改后 4 个完整周。
- 同一 query/page/country/device。
- 记录发布、索引、站点故障等事件。
- 缺少完整数据时写“未验证”，不写“提升”。

## 11. BLOCKED

- Search Console API。
- Bing Webmaster API。
- GA4 API。
- CrUX 字段数据。
- 每日自动落盘。

需要用户提供外部账号授权或持续 CSV 导出后，才能从“导入流程”升级为完全自动监测。
