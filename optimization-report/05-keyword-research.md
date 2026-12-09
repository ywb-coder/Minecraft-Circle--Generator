# 05 Keyword Research

审计日期：2026-12-09  
原则：搜索量、难度和流量未知时标记 Unknown，不编造第三方指标。

## 1. 数据来源与可信度

| 数据源 | 日期 | 用途 | 状态 |
|---|---|---|---|
| 仓库内 GSC 人工转录 | 截至 2026-10-24 | 真实查询、点击、展示、平均排名 | 已验证的历史数据 |
| `docs/seo-indexing-plan.md` | 2026-11-26 | 最新仓库内 GSC/GA 汇总基线 | 已验证的历史数据，未在本轮重新读取 GSC |
| GSC/GA 原始导出 | 2026-08 至 2026-09 | 趋势和历史页面 | 已验证的归档数据 |
| 用户提供的 GA4 / Search Console 联表 | 2026-11-09 至 2026-12-06 | 当前 query、landing page、国家、事件和渠道 | 本轮已读取 |
| 2026-12-09 SERP 探针 | 2026-12-09 | 当前 Bing/Google 结果样本 | 公共探针，Google 多次被封锁 |
| 竞品公开页面 | 2026-12-09 | 页面结构、标题、功能宣称 | 实时抓取 |
| Google/第三方关键词量 | 2026-12-09 | 搜索量、难度 | BLOCKED，未使用 |

本轮没有 Google Keyword Planner、Ahrefs、Semrush 或 DataForSEO，因此不填写搜索量和难度。GA4/Search Console 导出现在可用于 click、impression 和 average position，但仍不是完整的原始 GSC 导出。

## 2. 用户提供的最新 GA4 / Search Console 数据

窗口：2026-11-09 至 2026-12-06。

总览：

| 指标 | 值 |
|---|---:|
| Active users | 569 |
| New users | 565 |
| Sessions | 684 |
| Events | 4,289 |
| Average engagement | 32.12 s |

渠道：

| 渠道 | Sessions | Engaged rate | Average engagement |
|---|---:|---:|---:|
| Direct | 497 | 8.65% | 7.2 s |
| Organic Search | 176 | 51.14% | 68.8 s |
| AI Assistant | 6 | 100% | 415.8 s |

数据质量警告：

- Singapore 有 365 active users，但 engaged sessions 为 0。
- Direct 有 497 sessions，engaged rate 只有 8.65%。
- 不能把 569 active users 全部当作目标市场用户，需先过滤疑似 bot、测试或错误归因流量。

Search Console landing-page 联表：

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

查询级可见行合计 11 clicks / 1,498 impressions。landing 级合计 62 clicks / 3,909 impressions，两者不能混用，原因是 GA4 Search Console 集成的隐私阈值和归因差异。

最重要的可见 query：

| Query | Clicks | Impressions | Avg position | 判断 |
|---|---:|---:|---:|---|
| `circle generator` | 0 | 570 | 8.69 | 最大曝光，但摘要没有产生点击 |
| `cercle minecraft` | 0 | 57 | 1.40 | 排名极高但 0 click，法语 title/desc 严重不匹配 |
| `minecraft circle generator` | 0 | 17 | 52.59 | 英语 head term 仍远 |
| `generador de circulos minecraft` | 0 | 15 | 21.80 | 相比 10 月明显下滑或数据窗口不同 |
| `21x21 circle minecraft` | 0 | 13 | 6.23 | 精准尺寸词已有前 10 排名 |
| `33 diameter circle minecraft` | 0 | 11 | 6.45 | 精准尺寸词已有前 10 排名 |
| `круг в майнкрафте сайт` | 1 | 17 | 8.76 | 俄语长尾有 CTR 信号 |

结论：

- 当前最大机会不是新增页面，而是修复已经进入前 10 的尺寸页和法语页的标题/描述。
- `circle generator` 需要 title、H1 和内容明确覆盖 circle generator 语义。
- `cercle minecraft` 是异常明确的法语 CTR 机会。

## 3. 历史仓库内基线

`docs/seo-indexing-plan.md` 记录的 2026-11-26 基线：

| 指标 | 近 28 天 | 近 3 个月 |
|---|---:|---:|
| Clicks | 89 | 303 |
| Impressions | 4,500 | 17,100 |
| CTR | 2.0% | 1.8% |
| Average position | 11.1 | 12.9 |
| Indexed pages | 74 | 74 |

这组数据不能代表 2026-12-09 当前表现，但可作为 2026 年 11 月最后验证基线。

较早的 2026-10-24 GSC 数据曾显示：

- `/es/` 单页 47 clicks / 2,995 impressions。
- 西班牙语工具词显著领先英语 head term。
- `generador de circulos minecraft` 是当时最大查询。
- 英语 `minecraft circle generator` 仍在 10 名外。

## 4. 2026-12-09 公共 SERP 探针

结果文件：

- `docs/gsc/serp-20261209.csv`
- `docs/gsc/serp-detail-20261209.csv`
- `docs/gsc/serp-probe-20261209.csv`

| Query | Engine | CircleGen 位置 | 判断 |
|---|---|---:|---|
| `minecraft circle generator` | Bing | 未进前 10 | 英文 head term 竞争强 |
| `minecraft circle chart` | Bing | 未进前 9 | Bing 返回结果与意图不匹配，不能据此判断排名 |
| `minecraft circle generator 101` | Bing | 未进前 9 | Bing 结果被 Minecraft 官方页占据，样本有效性低 |
| `pixel circle minecraft` | Bing | 未进前 10 | 被 Google Pixel 内容污染 |
| `我的世界圆形生成器` | Google | 未在返回样本中发现 | Google 只返回了 1 条移动应用结果 |
| `minecraft kreis generator` | Bing | 未进前 9 | 样本被 Minecraft 官方页占据，不能据此判断排名 |

结论：

- 该探针能证明当前公共结果中 CircleGen 的可见度弱，但不能替代 GSC。
- Google 查询自动化被封锁，不能据此声称 Google 收录或排名。

## 5. 关键词地图

搜索量统一为 Unknown。优先级来自已验证 GSC、页面意图、竞品覆盖和当前产品能力。

| 关键词或查询族 | Intent | Country / Language | 当前证据 | Target URL | Priority |
|---|---|---|---|---|---|
| circle generator | Transactional | Global / en | 当前 570 impressions，平均 8.69，0 click | `/` | P0 CTR 修复 |
| minecraft circle generator | Transactional | Global / en | 当前 17 impressions，平均 52.59；Bing 未进前 10 | `/` | P1 |
| minecraft sphere generator | Transactional | Global / en | 产品页和能力存在；无当前量化数据 | `/sphere/`、`/sphere/15/` | P1 |
| minecraft dome generator | Transactional | Global / en | 产品页和能力存在；无当前量化数据 | `/dome/`、`/dome/15/` | P1 |
| minecraft oval generator | Transactional | Global / en | 产品页和指南存在；维度元数据有错误 | `/oval/`、`/oval/15/7/` | P0 修复后推进 |
| minecraft circle chart | Informational/Tool | Global / en | 博客指南存在；SERP 样本混杂 | `/blog/minecraft-circle-guide/` | P2 |
| minecraft circle sizes | Informational | Global / en | 专门尺寸文章存在 | `/blog/minecraft-circle-sizes/` | P1 |
| how to make a circle in minecraft | Informational | Global / en | 已有指南；搜索竞争高 | `/blog/minecraft-circle-guide/` | P1 |
| how many blocks in a 15 block circle | Question | Global / en | 15 页与 FAQ 可承接 | `/circle/15/` | P1 |
| how many blocks in a 21 block circle | Question | Global / en | 21 页与 FAQ 可承接 | `/circle/21/` | P1 |
| how many blocks in a 31 block circle | Question | Global / en | 31 页与 FAQ 可承接 | `/circle/31/` | P1 |
| how many blocks in a 101 block circle | Question | Global / en | 101 页与 FAQ 可承接 | `/circle/101/` | P1 |
| minecraft 15x15 circle | Size long-tail | Global / en | 已有 15 尺寸页 | `/circle/15/` | P1 |
| minecraft 21x21 circle | Size long-tail | Global / en | 已有 21 尺寸页 | `/circle/21/` | P1 |
| minecraft 33x33 circle | Size long-tail | Global / en | 历史 GSC 曾进入第 1 页 | `/circle/33/` | P1 |
| minecraft 101x101 circle | Size long-tail | Global / en | 已有 101 尺寸页 | `/circle/101/` | P1 |
| minecraft torus generator | Transactional | Global / en | 只有 2 个可索引 preset | `/torus/` | P2 |
| minecraft ellipsoid generator | Transactional | Global / en | 只有 2 个可索引 preset | `/ellipsoid/` | P2 |
| generador de circulos minecraft | Transactional | ES | 当前 15 impressions，平均 21.8，0 click；2026-10 曾是最大查询 | `/es/` | P0 保护 |
| creador de circulos minecraft | Transactional | ES | 2026-10 GSC 有 212 impressions | `/es/` | P1 |
| circulos minecraft | Mixed | ES | 2026-10 GSC 有展示 | `/es/`、`/es/blog/` | P1 |
| cuantos bloques tiene un circulo de 15 | Question | ES | 有尺寸文章和 15 页 | `/es/blog/medidas-circulos-minecraft/`、`/es/circle/15/` | P1 |
| como hacer un circulo en minecraft | Informational | ES | 有完整西语指南 | `/es/blog/como-hacer-circulos-minecraft/` | P1 |
| como hacer una cupula en minecraft | Informational | ES | 已有专门文章 | `/es/blog/como-hacer-cupula-minecraft/` | P2 |
| generador de esferas minecraft | Transactional | ES | 2026-10 内部分析标记为机会 | `/es/sphere/` | P1 |
| minecraft kreis generator | Transactional | DE | 当前公共 SERP 样本无效；无 GSC 量化证据 | `/de/`、`/de/circle/` | P2 |
| cercle minecraft | Transactional | FR | 当前 57 impressions，平均 1.40，0 click | `/fr/`、`/fr/circle/` | P0 CTR 修复 |
| генератор кругов майнкрафт | Transactional | RU | 历史 GSC 有本地首页表现 | `/ru/` | P1 |
| gerador de circulos minecraft | Transactional | PT/BR | 2026-10 巴西有点击 | `/pt/`、`/pt/circle/15/` | P1 |
| generatore di cerchi minecraft | Transactional | IT | 历史 GSC 有本地首页展示 | `/it/` | P2 |
| 我的世界圆形生成器 | Transactional | zh-CN | 页面存在；Google 探针返回移动应用 | `/zh/` | P2 |

## 6. 查询意图分层

### Tool intent

用户希望立即生成、下载或复制：

- circle generator
- sphere generator
- dome generator
- oval generator
- torus generator
- generador de círculos

承接页应是工具本身或对应 shape hub，而不是长博客。

### Size intent

用户已经知道大概尺寸：

- 15x15 circle
- 21x21 circle
- 101 circle
- sphere 15
- torus 21 tube 4

这类页面最大的差异点是准确块数、材料和层数。当前维度元数据错误会直接破坏这类意图。

### Answer intent

- how many blocks
- how to build
- odd vs even diameter
- circle vs oval
- Java vs Bedrock

这类问题应由尺寸页可见 FAQ、博客直答段和对比表承接。

### Comparison intent

- best minecraft circle generator
- plotz alternative
- donat studios alternative

当前不建议先写自夸型“best”榜单。应先进入第三方榜单，并用可验证的对比事实改善自身页面。

## 7. 关键词机会判断

### 已验证最大的机会

1. 西班牙语工具词：已有真实 GSC 证据。
2. 尺寸长尾：页面已存在，修正事实和 title 后即可参与。
3. 精确块数问答：产品可生成唯一数据，竞争者常手工填写。
4. 多语言首页：历史 GSC 显示意、俄、葡、波兰等本地首页能有展示。

### 高概率但未量化的机会

- `minecraft sphere generator`
- `minecraft dome generator`
- `minecraft oval generator`
- `cuántos bloques círculo X`
- `Minecraft circle blueprint`
- `Minecraft circle generator with layers`
- `Minecraft circle generator with PNG download`

这些词与现有能力高度匹配，但没有可靠搜索量数据，不应写成“高搜索量”。

### 不应追求的方向

- 用大量“best”页面自吹排名。
- 为 5 到 255 每个偶数尺寸继续生成薄页面。
- 把 Google Pixel 品牌污染词当作品牌增长主方向。
- 只翻译英文关键词而不做本地表达研究。

## 8. 下一轮关键词研究所需数据

- GSC 最近 3 个月和 16 个月 query/page/country/device 导出。
- Bing Webmaster Tools 当前查询和索引数据。
- Google Keyword Planner 或一个有权限的第三方关键词 API。
- Google Trends 的 5 个核心词。
- 西语、俄语、葡语、德语的本地 SERP 样本。

在这些数据到位前，关键词地图只能用于内容规划，不能用于预测流量。
