# 04 GEO Audit

审计日期：2026-12-09  
评估对象：AI 可发现性、可读取性、可提取性、事实可信度和实体一致性

## 1. 总体结论

PixelCircle/CircleGen 的 GEO 基础设施是完整的：

- 主要内容存在于初始 HTML。
- 页面有清晰 H1、H2、表格、步骤和事实块。
- `llms.txt`、`llms-full.txt`、robots、sitemap、JSON-LD 都已部署。
- AI 搜索和训练 crawler 的 UA 请求均返回 200。
- 站点有产品名称消歧、GitHub 来源和联系渠道。
- 尺寸页提供其他工具少见的精确块数和逐层数据。

当前 GEO 的主要风险不是“AI 读不到”，而是“AI 读到了错误或互相冲突的事实”。

## 2. AI 访问与抓取

2026-12-09 线上请求 `/circle/15/`：

| User-Agent | HTTP | 响应大小 |
|---|---:|---:|
| OAI-SearchBot | 200 | 66,535 bytes |
| ChatGPT-User | 200 | 66,535 bytes |
| PerplexityBot | 200 | 66,535 bytes |
| Claude-SearchBot | 200 | 66,535 bytes |
| ClaudeBot | 200 | 66,535 bytes |
| Googlebot | 200 | 66,535 bytes |
| Bingbot | 200 | 66,535 bytes |

robots 策略：

- `User-agent: *` 全站 Allow。
- 显式列出 GPTBot、OAI-SearchBot、ChatGPT-User、PerplexityBot、ClaudeBot、Google-Extended、Applebot-Extended、Bytespider、Cohere-AI、Diffbot。
- 当前同时允许搜索、用户触发抓取和模型训练。
- 没有任何 named group 阻断通配符规则。
- 没有 Content-Signal，也没有按 search、ai-input、ai-train 分离策略。

判断：

- 可访问性 PASS。
- 训练与引用策略尚未做出明确商业选择，但这不影响当前可被抓取。

## 3. 最严重的 GEO 问题

### GEO-01 P0: 机器可读文件包含错误事实和 404

`/llms.txt` 和 `/llms-full.txt`：

- 声称“every size from 5 to 256 blocks”都有预渲染页面。
- 当前只有 29 个 allowlist 尺寸路径，共 319 个多语言尺寸页。
- 链接 `/torus/41/8/`、`/ellipsoid/25/17/11/` 不在 sitemap，线上 404。
- “only tool”这类最高级声明缺少可重复验证范围。

影响：

- `llms.txt` 本来是给模型高置信事实的入口，现在会把模型引向错误事实和死链。

### GEO-02 P0: FAQPage 与可见内容不一致

- 366 个 FAQPage 中，320 个页面至少有一个问题没有出现在可见 HTML。
- 319 个尺寸页的三个 FAQ 全部只在 JSON-LD 中。
- `/es/blog/como-hacer-circulos-minecraft/` 有 3 个 schema-only FAQ。

影响：

- 结构化数据不再只是“帮助理解”，而是与页面真实内容不一致。
- AI 可能引用用户看不到、也无法核对的答案。

### GEO-03 P0: 尺寸事实在标题和正文之间冲突

- Oval 页面 URL 和正文显示 15×7，title 和 H1 显示 15×15。
- Ellipsoid 页面 URL 和正文显示 15×11×7，description 显示 15×15。
- Torus 页面标题不显示 tube 参数。

影响：

- 对生成式搜索来说，URL、title、H1 和 description 是提取产品事实的高优先级位置。
- 同一页面出现两个尺寸事实时，模型会降低引用信心。

### GEO-04 P0: 本地化博客的块数与生成器冲突

- de、fr、pt、ru 的 15 Sphere 写成 1,143 blocks，实际 482。
- de、fr、pt、ru 的 15 Dome 写成 570 blocks，实际 261。

影响：

- 这类精确数字最容易被 AI 直接引用。
- 错误会跨页面、跨语言和跨渠道扩散。

### GEO-05 P1: 缺少可核验的人作者和领域经验信号

- 博客作者是 Organization `CircleGen`。
- About 只说“independent developer”，没有公开姓名、履历、Minecraft 建筑经验或审稿流程负责人。
- 联系信息存在，GitHub 来源存在，这有助于信任，但不足以建立第一手经验。

判断：

- 不要求公开个人隐私。
- 但如果希望提升 E-E-A-T，需要一个真实可验证的作者或编辑实体，以及其经验范围。

### GEO-06 P1: 新鲜度信号不一致

- `CONTENT_UPDATED` 是 `2026-10-26`。
- 当前代码提交是 2026-11-26。
- 线上 HTML 的 `dateModified` 仍是 2026-10-26。
- sitemap 没有 `lastModified`。
- 页脚对所有页面显示同一个更新时间。

影响：

- AI 无法判断哪些尺寸或指南最近被重新计算或审核。
- 统一日期会制造“全站经常更新”的表象，但没有可验证的变更粒度。

### GEO-07 P1: 本地化内容未经本地审核

- `src/lib/blog-content.ts` 明确标记 de、fr、pt、ru 为 machine-translated。
- 这 24 个文章页的可见正文明显短于英文和西班牙语版本。
- 发现的事实错误证明目前没有按页面执行可靠审核。

影响：

- AI 搜索按语言选择来源，可能更愿意引用本语言内容。
- 低质量翻译会把错误事实放大，并影响全站质量判断。

### GEO-08 P1: 66 个中心页是孤岛

- 中心页包含结构化尺寸表，本来是 AI 提取“全部尺寸”的理想页面。
- 首页和尺寸页均不链接它们。
- 页面文字仅 52 到 93 个词，缺少“如何选尺寸”“常见错误”等可引用段落。

影响：

- AI 即使抓到中心页，也只能得到一张表，缺少解释和上下文。
- 没有内部链接时，检索系统和 agent 更难发现这些页面。

### GEO-09 P1: 结构化数据实体没有统一 `@id`

- Organization 在首页和 About 多次重复定义。
- WebSite、WebApplication、SoftwareApplication、WebPage 没有共享实体 ID。
- Article author、publisher、provider 多以文本对象重复描述。

影响：

- 搜索引擎和 AI 需要在多个节点之间猜测它们是同一个产品。
- 品牌是 CircleGen、站点是 PixelCircle、相似工具叫 Pixel Circle Generator，实体更需要统一。

### GEO-10 P2: 发现文件没有从页面显式链接

- `llms.txt` 存在于根目录，但首页 head 和 footer 没有链接它。
- 没有 `link rel="alternate" type="text/markdown"`。
- 没有 AI catalog、OpenAPI、MCP 或其他 agent action surface。

判断：

- 这不是当前排名缺陷。
- 但 Agent Readiness 的实践表明，被发现的文件往往是从页面点击进入的，而不是被猜路径。

## 4. 现有 GEO 优势

### 清晰的产品定义

首页、About 和 `llms.txt` 都能回答：

- 是什么：免费 Minecraft 图形蓝图生成器。
- 解决什么：把尺寸转成逐块蓝图。
- 支持什么：Circle、Oval、Sphere、Dome、Arc、Torus、Ellipsoid。
- 如何开始：直接使用首页工具。
- 是否有账号或付费门槛：无账号、免费工具。

### 事实密度高

尺寸页包含：

- 精确 block count。
- 逐行方块数。
- 相邻尺寸差异。
- 材料数量。
- 层数。
- 建造步骤。
- 尺寸专属用途。

这是可被 AI 引用的高质量事实结构。

### 品牌消歧清楚

网站明确指出 `CircleGen` 是 `pixelcircle.online`，不与 `pixelcirclegenerator.com` 混淆，并给出功能差异。

### 机器可读输出完整

- 1,814 个 JSON-LD 块均可解析。
- WebSite、Organization、WebApplication、BlogPosting、BreadcrumbList、FAQPage、SoftwareApplication、Dataset、ItemList 均已使用。
- 大部分结构数据字段与页面来源一致，错误集中在 FAQ 可见性和少数 Dataset 字段。

## 5. AI 可见性数据状态

仓库内最后一次 GEO 基线为 `docs/geo/baseline.json`，日期 2026-10-29：

- 8 个中文可用平台。
- 160 次问题采集。
- CircleGen 被提及 41 次，mention rate 25.6%。
- 17 个选型问题中没有一次位列第一。
- AIVO 64。

用户提供的 GA4 导出补充了真实 AI 推荐渠道信号：

- 2026-11-09 至 2026-12-06：AI Assistant 6 sessions。
- 6 sessions 全部为 engaged sessions。
- 平均互动时长 415.8 秒。
- 114 个事件。
- New-user source 中 `chatgpt.com / ai-assistant` 为 3 人。

解读：

- AI 推荐流量量级很小，但用户质量和停留时间显著高于 Direct。
- 样本只有 6 sessions，不能据此推断当前 AI 提及率或引用率。
- AI Assistant 渠道值得作为长期观测指标，不能把一次结果当作增长证明。

限制：

- `docs/geo/baseline.json` 是项目内部历史基线，本轮没有重新独立执行同一套登录态采集。
- 没有获得当前 ChatGPT、Gemini、Perplexity、Copilot 的账号或生产 API 访问。
- 单次 AI 回答具有随机性，不能当成稳定排名。

因此本报告不宣称当前 AI 提及率或引用率。

## 6. GEO 修复顺序

1. 修复产品事实和数据源，先确保每个数字只有一个来源。
2. 修复 `llms.txt` 链接和覆盖声明。
3. 让 FAQPage 与可见内容一致。
4. 统一个人、组织和应用的 schema 实体 ID。
5. 用真实更新时间驱动可见日期、`dateModified` 和 sitemap `lastModified`。
6. 连接中心页，并把中心页扩展成可选型、可解释、可引用的 hub。
7. 对 de、fr、pt、ru 做语言和事实双重审核。
8. 建立 20 个固定 prompt、4 个主流 AI 引擎、3 到 5 次重复的月度可见性基线。

不要为了 GEO 新增一批 FAQ 或 JSON-LD。先修正现有内容，再增加结构。
