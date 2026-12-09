# 09 Priority Roadmap

审计日期：2026-12-09  
本阶段只审计，未修改业务代码。

## 1. P0：先修事实和索引信号

| # | 任务 | 证据 | 产出 | 验收 |
|---:|---|---|---|---|
| 1 | 建立单一 ShapeFacts / Dimensions 数据源 | Oval、Ellipsoid、Torus 标题错误；博客块数冲突 | 统一 title、description、H1、JSON-LD、llms、博客变量 | 任意形状的 URL、title、H1、正文和 schema 维度一致 |
| 2 | 修复 4 个本地化博客的 482/261 数据 | Sphere 实际 482，Dome 实际 261 | 删除未计算硬编码 | 全站再无 1,143/570 错误表述 |
| 3 | 修复 llms 链接和覆盖声明 | 2 个 404 链接；29 vs every-size 冲突 | 从 sitemap/allowlist 生成链接和声明 | llms 所有 URL 200，文字与 sitemap 一致 |
| 4 | FAQPage 与可见 FAQ 对齐 | 320 页 schema-only FAQ | 可见 FAQ 或移除 schema | schema checker 0 个不可见问题 |
| 5 | 修复永久链接出现 404 | 任意白名单外尺寸生成永久链接 | 调用 allowlist 判断 | 工具不会复制未生成静态 URL |

## 2. P1：结构与内容质量

| # | 任务 | 证据 | 产出 | 验收 |
|---:|---|---|---|---|
| 6 | 连接 66 个形状中心页 | 全站 0 入链 | 首页入口、breadcrumb、hub 回链 | 中心页不再零入链，至少 3 个上下文链接 |
| 7 | 重写尺寸页 title/description | 69 个 title > 60，20 个重复 title | 维度正确、意图明确的标题 | 95%+ title ≤ 60；无重复；主要查询前置 |
| 8 | 补 OG 元数据 | og:url 缺失 444，type 缺失 387，image 缺失 68 | canonical-driven OG | 全部可索引页有 url/type/title/desc/image |
| 9 | 补中心页正文 | 52 到 93 词，6 个 hub 共用同语言描述 | 形状定义、选型、错误、材料、指南 | 每个 hub 有独特正文和 description |
| 10 | 审核 de/fr/pt/ru 内容 | 24 个本地文章中有 14 个 < 250 词，含事实错误 | 语言与事实双重审稿 | 每个保留文章有本地 reviewer、正确数据和独特内容 |

## 3. 数据与 GEO

| # | 任务 | 证据 | 验收 |
|---:|---|---|---|
| 11 | 统一 schema `@id` | Organization/WebSite/App 分散 | 同一品牌实体稳定 ID |
| 12 | 修复 Dataset 字段 | sphere outlineBlockCount 为 1 | 字段名、值和可见数据一致 |
| 13 | 页面级更新时间 | 全站统一 2026-10-26 | sitemap、dateModified、可见日期使用真实更新 |
| 14 | llms 可发现 | 页面未链接 llms | 首页 head 或 footer 有明确入口 |
| 15 | 建立 AI 可见性基线 | 当前无实时访问 | 4 引擎 × 20 prompt × 3 次重复，记录提及率和首选率 |

## 4. 工程门禁

| # | 任务 | 证据 | 验收 |
|---:|---|---|---|
| 16 | 修复 lint ignore | `npm run lint` 扫 stale build | `npm run lint` 只扫源码并 0 errors |
| 17 | 更新 E2E SEO 测试 | `/sphere/33/` 仍按 noindex 期待 | 231 / 231 pass |
| 18 | 增加 metadata/FAQ/llms/orphan 自动检查 | 当前只检查 sitemap 和 hreflang | CI 阻止同类问题回退 |
| 19 | 升级依赖 | Next 16.3 命中 critical advisories | `npm audit` 风险显著下降，build 通过 |
| 20 | 显式 AI crawler 策略 | 当前全部允许训练和引用 | 商业策略写入 robots 或 Content-Signal |

## 5. 性能与 UX

| # | 任务 | 证据 | 验收 |
|---:|---|---|---|
| 21 | 补图片 width/height | Lighthouse `unsized-images` | 尺寸页无 unsized-images |
| 22 | 减少未使用 JS 和主线程工作 | TBT 250 到 310 ms | 移动端 TBT 接近或低于 200 ms |
| 23 | 修复 Oval 厚度滑杆 | 控件存在但不改变结果 | 滑块生效或隐藏 |
| 24 | 完整 share state | 当前丢 tube/depth/thickness 等 | 分享链接恢复全部关键参数 |

## 6. 增长和外部权限

| # | 任务 | 依赖 |
|---:|---|---|
| 25 | GSC 原始导出复核 | Google Search Console |
| 26 | Bing/Copilot 索引复核 | Bing Webmaster Tools |
| 27 | 过滤疑似无效流量并验证 GA4 事件 | 已有一版导出；需要 GA4 细分和内部测试标记 |
| 28 | 当前 CrUX/CWV | Search Console 或 CrUX |
| 29 | 关键词量 | Keyword Planner/Ahrefs/Semrush/DataForSEO |
| 30 | Reddit/Pinterest/Minecraft 社区 | 对应账号和社区规则 |

## 7. 推荐执行顺序

### 第 1 批：事实正确性

- ShapeFacts 单一数据源。
- 维度标题。
- 块数。
- llms。
- FAQ。
- 永久链接。

### 第 2 批：抓取和结构

- 中心页内链。
- title/description。
- OG。
- schema entity。
- 更新时间。

### 第 3 批：内容质量

- Hub 正文。
- 本地化审稿。
- 西语和英语问答扩展。

### 第 4 批：外部增长

- GA4 无效流量过滤。
- GSC/Bing/CrUX 数据接入。
- 关键词量。
- 社区与图片渠道。
- AI 可见性复测。

## 8. Go / No-Go 条件

在以下条件满足前，不建议新增更多程序化页面：

- 所有公开数字与 generator 一致。
- llms 无死链。
- FAQ schema 与可见内容一致。
- 中心页不再是孤岛。
- 所有 breadcrumb 和 canonical 正确。
- E2E 恢复到 100% pass。

## 9. 最值得先做的 10 项

1. 统一 shape dimensions 和 block count 数据源。
2. 修正 Oval/Ellipsoid/Torus metadata。
3. 修正 de/fr/pt/ru 博客块数。
4. 修复 llms 死链和错误覆盖声明。
5. 修 FAQ 可见性。
6. 连 66 个中心页。
7. 修永久链接和 share state。
8. 重写超长、重复标题并补 OG。
9. 审核本地化内容并处理薄页面。
10. 过滤新加坡 Direct 等疑似无效流量，补齐 GSC/Bing/CrUX 后重设增长目标。
