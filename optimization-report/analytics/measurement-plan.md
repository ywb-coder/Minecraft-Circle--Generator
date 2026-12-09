# GA4 Measurement Audit and Plan

审计日期：2026-12-09  
数据目录：`E:\myselfProject\mc\分析数据`  
数据窗口：2026-11-09 至 2026-12-06  
媒体资源：`pixelcircle.online` / `pixelcircle`

## 1. 数据文件

| 文件 | 用途 |
|---|---|
| `报告概况.csv` | 总量、标题、来源/媒介、页面标题 |
| `了解网站和_或应用流量概览.csv` | 国家、城市、时间序列 |
| `流量获取情况_带来会话的主渠道组（默认渠道组）.csv` | 渠道组 |
| `网页和屏幕_网页路径和屏幕类.csv` | 页面路径 |
| `受众特征详情_国家_地区.csv` | 国家质量 |
| `事件_事件名称.csv` | 自定义事件 |
| `查询_Google_搜索自然查询.csv` | Search Console query 联表 |
| `Google_自然搜索流量_着陆页_+_查询字符串.csv` | Search Console landing-page 联表 |
| `查看用户互动度和留存率概览.csv` | 新用户、回访和留存 |

## 2. 量级与数据质量

总览：

| 指标 | 值 |
|---|---:|
| Active users | 569 |
| New users | 565 |
| Events | 4,289 |
| Page views | 2,114 |
| Sessions | 684 |
| Active-user average engagement | 32.12 秒 |

关键异常：

- Singapore：365 active users、363 new users、0 engaged sessions、0 平均互动。
- Direct：497 sessions、43 engaged sessions、8.65% engaged rate、7.2 秒平均互动。
- 新加坡与 Direct 的组合高度可疑，但本轮没有日志或 Bot 标记，不能断言具体原因。

判断：

- 569 是 GA4 记录的 active users，不是已验证的有效用户数。
- 任何月增长、转化率或市场判断都必须先排除疑似 bot、测试、服务器和错误归因流量。
- Singapore 不能作为真实第一市场。

## 3. 渠道

| 渠道 | Sessions | Engaged sessions | Engaged rate | Avg engagement | Events |
|---|---:|---:|---:|---:|---:|
| Direct | 497 | 43 | 8.65% | 7.2 s | 2,287 |
| Organic Search | 176 | 90 | 51.14% | 68.8 s | 1,846 |
| AI Assistant | 6 | 6 | 100% | 415.8 s | 114 |
| Unassigned | 3 | 0 | 0% | 29.3 s | 31 |
| Referral | 2 | 1 | 50% | 0.5 s | 11 |

解读：

- Organic Search 的参与度远高于 Direct，是可信流量主线。
- AI Assistant 只有 6 sessions，但 100% engaged、平均接近 7 分钟，值得继续观测。
- Direct 事件很多但参与度低，说明事件数量不能替代有效用户质量。

来源/媒介：

| Source / Medium | Sessions |
|---|---:|
| direct / none | 497 |
| google / organic | 117 |
| bing / organic | 46 |
| cn.bing.com / referral | 11 |
| chatgpt.com / ai-assistant | 6 |
| ahrefs.com / referral | 1 |
| comingup.io / not set | 1 |
| debutly.app / referral | 1 |
| ecosia.org / organic | 1 |
| yandex.ru / referral | 1 |

## 4. 国家

最高 active users：

| 国家 | Users | New users | Engaged sessions | Engaged rate | Avg engagement |
|---|---:|---:|---:|---:|---:|
| Singapore | 365 | 363 | 0 | 0% | 0 |
| China | 51 | 44 | 37 | 38.1% | 54.2 s |
| United States | 43 | 43 | 9 | 19.6% | 20.8 s |
| Russia | 14 | 14 | 17 | 80.9% | 195.4 s |
| Brazil | 11 | 11 | 8 | 61.5% | 161.0 s |
| Germany | 11 | 11 | 11 | 73.3% | 319.4 s |
| Mexico | 7 | 7 | 4 | 57.1% | 85.1 s |
| Italy | 6 | 6 | 6 | 54.5% | 277.5 s |
| Colombia | 5 | 5 | 1 | 14.3% | 23.2 s |
| Indonesia | 5 | 5 | 5 | 71.4% | 170.0 s |

排除疑似 Singapore 后，值得优先观察：

- Russia
- Brazil
- Germany
- Mexico
- Italy
- Indonesia

这与“只按语言支持数量推断市场机会”不同。应以真实参与度和 Search Console 数据为准。

## 5. 页面表现

| Page | Views | Active users | Views / user | Avg engagement |
|---|---:|---:|---:|---:|
| `/` | 510 | 103 | 4.95 | 51.7 s |
| `/zh/` | 376 | 46 | 8.17 | 40.4 s |
| `/ru/` | 363 | 21 | 17.29 | 167.7 s |
| `/es/` | 96 | 27 | 3.56 | 21.6 s |
| `/id/` | 96 | 3 | 32.0 | 210.7 s |
| `/fr/` | 61 | 14 | 4.36 | 17.1 s |
| `/pt/` | 61 | 21 | 2.90 | 15.8 s |
| `/pl/` | 57 | 12 | 4.75 | 9.0 s |
| `/it/` | 54 | 12 | 4.50 | 44.2 s |
| `/tr/` | 28 | 3 | 9.33 | 56.3 s |
| `/de/` | 19 | 8 | 2.38 | 5.5 s |

尺寸页：

| Page | Views | Active users | Avg engagement |
|---|---:|---:|---:|
| `/circle/33/` | 15 | 13 | 7.5 s |
| `/circle/15/` | 14 | 10 | 52.6 s |
| `/circle/21/` | 9 | 9 | 0.4 s |
| `/pt/circle/33/` | 9 | 7 | 319.1 s |
| `/es/circle/33/` | 8 | 6 | 68.3 s |
| `/circle/25/` | 7 | 6 | 0.8 s |
| `/it/circle/33/` | 7 | 4 | 124.3 s |
| `/circle/41/` | 5 | 5 | 37.0 s |

注意：

- 数据窗口跨越 2026-11-26 的可抓取面收口。
- `/circle/13/`、`/circle/17/`、`/sphere/11/`、`/torus/41/8/` 等旧路径出现在报告中，但当前构建已不生成，线上返回 404。
- 不能把历史路径的访问量当成当前页面表现。

## 6. Search Console 联表

### Landing pages

90 个 landing-page 行合计：

- 62 clicks。
- 3,909 impressions。

重点：

| Landing page | Clicks | Impressions | CTR | Avg position |
|---|---:|---:|---:|---:|
| `/ru/` | 13 | 360 | 3.61% | 11.17 |
| `/es/` | 11 | 384 | 2.86% | 22.97 |
| `/` | 7 | 984 | 0.71% | 12.28 |
| `/circle/33/` | 4 | 233 | 1.72% | 7.17 |
| `/circle/41/` | 4 | 116 | 3.45% | 7.04 |
| `/circle/15/` | 3 | 107 | 2.80% | 9.23 |
| `/fr/circle/33/` | 3 | 164 | 1.83% | **2.44** |
| `/it/circle/33/` | 2 | 44 | 4.55% | 2.50 |
| `/ru/circle/15/` | 2 | 38 | 5.26% | 5.97 |
| `/blog/minecraft-circle-guide/` | 1 | 127 | 0.79% | 12.44 |

### Queries

273 个 query 行合计：

- 11 clicks。
- 1,498 impressions。

query 与 landing 级总量不同，符合集成报告的隐私阈值和归因差异。不要用两者互相校验成同一总量。

重点 query：

| Query | Clicks | Impressions | Avg position |
|---|---:|---:|---:|
| `circle generator` | 0 | 570 | 8.69 |
| `cercle minecraft` | 0 | 57 | 1.40 |
| `pixel circle` | 1 | 25 | 25.2 |
| `круг майнкрафт` | 0 | 24 | 10.88 |
| `minecraft circle` | 0 | 21 | 42.48 |
| `pixel circle generator` | 0 | 21 | 47.24 |
| `minecraft circle generator` | 0 | 17 | 52.59 |
| `generador de circulos minecraft` | 0 | 15 | 21.8 |
| `how to make perfect circle minecraft` | 0 | 14 | 10.21 |
| `21x21 circle minecraft` | 0 | 13 | 6.23 |
| `33 diameter circle minecraft` | 0 | 11 | 6.45 |

最大 CTR 机会：

1. `circle generator`：曝光最大，排名接近第 9。
2. `cercle minecraft`：排名第 1.4，0 click，几乎确定是摘要、语言或搜索结果异常问题。
3. `21x21`、`25x25`、`33 diameter`、`41 block` 等尺寸词已有前 10 排名，但 title 和 description 没有产生点击。
4. `/fr/circle/33/` 页面平均排名 2.44，是当前最明确的高排名低 CTR 页面。

## 7. 事件与工具漏斗

| Event | Count | Users |
|---|---:|---:|
| `page_view` | 2,114 | 554 |
| `session_start` | 684 | 568 |
| `first_visit` | 565 | 564 |
| `user_engagement` | 225 | 102 |
| `view_search_results` | 207 | 120 |
| `shape_change` | 164 | 34 |
| `tab_view` | 160 | 38 |
| `builder_mode` | 30 | 16 |
| `download_png` | 30 | 8 |
| `scroll` | 29 | 24 |
| `builder_play` | 26 | 9 |
| `copy_setblock` | 17 | 8 |
| `copy_blocks` | 12 | 9 |
| `download_svg` | 12 | 4 |
| `download_json` | 8 | 4 |
| `download_csv` | 4 | 1 |
| `copy_link` | 2 | 2 |

解读：

- 事件已经存在，但用户级漏斗很低。
- 34 人有 shape change，8 人下载 PNG，8 人复制 setblock。
- `copy_link` 只有 2 人，和当前 share state 不完整的问题一致，但样本太小。
- 所有关键事件数为 0，说明 GA4 尚未把生成或导出定义为关键事件。

## 8. 数据质量问题与修正

### P0: 疑似无效 Direct / Singapore 流量

建议：

1. 在 GA4 建 audience 或 comparison，排除 Singapore Direct 0 engagement。
2. 检查 Vercel 日志、部署触发、预览 URL、健康检查、自动化任务。
3. 检查是否把 owner/test traffic 标成 internal traffic。
4. 检查是否有 bot 或 preview deployment 使用生产 measurement ID。
5. 对有效 Organic Search 和 AI Assistant 做前端渠道比较。

### P1: 事件缺少 key event

建议把以下事件定义为 key event，或建立多事件转化：

- `download_png`
- `copy_setblock`
- `download_svg`
- `copy_blocks`
- `copy_link`

关键是不要把所有事件都当同一个价值。

### P1: Share state 与事件定义

当前分享链接不保存 torus tube、ellipsoid depth、thickness、inner、坐标和层。

建议：

- 修完 share state 后重新验证 `copy_link`。
- 在 event param 中加入 `shape`、`blocks`、`has_layers`、`locale`。

### P1: `view_search_results` 含义需确认

207 次 `view_search_results` 不是产品当前的核心动作。需确认它来自站点搜索、Search Console 还是第三方自动事件。不要把它当成站内搜索需求。

## 9. 新测量框架

### 必看指标

| 指标 | 用途 |
|---|---|
| Organic sessions | 自然搜索主线 |
| Organic engaged sessions | 有效自然访问 |
| AI Assistant sessions | AI 推荐 |
| Shape change users | 进入工具核心流程 |
| Download users | 完成导出 |
| Copy/setblock users | 实际建造用途 |
| Landing clicks/impressions | CTR |
| Average position | 查询位置 |

### 推荐 GA4 事件

保留现有：

- `shape_change`
- `tab_view`
- `builder_mode`
- `builder_play`
- `download_png`
- `download_svg`
- `download_csv`
- `download_json`
- `copy_blocks`
- `copy_setblock`
- `copy_link`

新增或确认：

- `size_change`
- `preview_3d`
- `layer_change`
- `language_change`
- `export_failure`
- `share_url_loaded`
- `outbound_click`

不要重复创建等同事件。

### 漏斗

1. Landing page view。
2. `shape_change` 或 `size_change`。
3. `preview_3d` / `layer_change` / `builder_mode`。
4. `download_*` 或 `copy_*`。
5. `copy_link` 或后续回访。

## 10. 每周复盘模板

| 指标 | 本周值 | 上周值 | 说明 |
|---|---:|---:|---|
| GSC clicks |  |  | 原始 GSC |
| GSC impressions |  |  | 原始 GSC |
| GSC CTR |  |  | 排除品牌和数据异常 |
| Organic sessions |  |  | GA4 |
| AI Assistant sessions |  |  | GA4 |
| Search Console landing CTR |  |  | 按页面 |
| Top 10 striking distance |  |  | 4 到 15 位 |
| Shape change users |  |  | GA4 |
| Export users |  |  | GA4 |
| Copy setblock users |  |  | GA4 |
| Exclusion rate |  |  | 无效 Direct / bot 过滤 |

## 11. 报告结论

当前 GA4 数据最有价值的信息不是 569 active users，而是：

1. Organic 和 AI Assistant 的参与度明显高于 Direct。
2. 法语和尺寸页已有排名，但 CTR 严重不足。
3. 事件已经覆盖工具核心流程，但尚未定义成功。
4. Singapore Direct 异常必须先解决，否则后续增长判断会被污染。

在这四个问题处理完之前，不应根据当前总量设置“增长百分比”目标。
