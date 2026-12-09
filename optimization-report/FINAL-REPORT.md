# PixelCircle.online SEO + GEO 第一轮审计总结

日期：2026-12-09  
项目：`E:\myselfProject\mc\circle-generator`  
网站：https://pixelcircle.online/

## 0. 第二阶段 P0 修复状态（2026-12-09）

第二阶段已在独立分支 `seo-p0-fact-fixes` 完成，基线提交为 `611ca41`。本轮没有新增 URL，核心生成算法未修改。

已关闭：

- 统一 ShapeFacts 和 Dimensions 数据源。
- 修复 Oval、Ellipsoid、Torus 的 title、description 和 H1。
- 修复 de、fr、pt、ru 的 12 个本地化博客块数错误。
- 修复 `llms.txt` / `llms-full.txt` 的 404 和错误覆盖声明。
- 为 319 个尺寸页补齐与 FAQPage 完全一致的可见 FAQ。
- 修正 Dome 的几何方向描述和 Dataset depth 含义。
- 修正英文与西班牙语博客的 FAQ 可见性。

最终验证：

- Unit tests：99 / 99。
- TypeScript：PASS。
- Production build：PASS。
- 内容事实检查：444 HTML pages、51 llms URLs、FAQ/metadata/schema clean。
- Sitemap：442 URLs，5,046 hreflang，0 missing target。
- Playwright E2E：260 / 260。

详细记录：

- `optimization-report/12-p0-fix-log.md`
- `optimization-report/13-data-consistency-report.md`
- `optimization-report/14-p0-test-report.md`

仍未关闭：

- 66 个形状中心页缺少内部入链。
- 永久链接仍可能与 allowlist 外 URL 不一致。
- 非形状页面的 Open Graph 不完整。
- de、fr、pt、ru 仍需母语内容审核。
- Organization / WebSite / SoftwareApplication 的统一实体 `@id` 尚未实施。

注意：下文保留第一轮审计原始问题清单，用于历史对照；P0 数据的当前关闭状态以本节和 12–14 号报告为准。

## 0.1 第三阶段 P1 结构与搜索表现状态（2026-12-09）

第三阶段已在分支 `seo-p1-structure-growth` 完成。

已关闭：

- 66 / 66 个形状中心页不再孤立，最低 3 个 contextual inbound。
- 首页新增 6 个本地化形状中心入口。
- 319 个尺寸页新增 Home / Shape hub / size breadcrumb。
- Copy link 保存完整生成器状态。
- Permanent link 严格遵循静态 allowlist，Sphere 25 等不再显示虚假永久链接。
- 可索引页面 Open Graph 完整覆盖 442 / 442。
- 首页、法语首页、Circle 21/33、法语 Circle 33 完成基于真实数据的 title/description 调整。
- Organization、WebSite、SoftwareApplication、WebPage、Breadcrumb、FAQ、Dataset 和 BlogPosting 使用稳定 `@id` 关联。
- 隐私政策日期与站点内容日期分离。
- 无本地博客的 tr/it/pl/id/zh 不再显示英文博客回退链接。

最终验证：

- Unit tests：102 / 102。
- TypeScript：PASS。
- Production build：PASS。
- Internal links：0 broken，66 / 66 hubs non-orphan。
- OG：6 个核心字段均为 442 / 442。
- JSON-LD：1,880 blocks，0 syntax error。
- Playwright E2E：271 / 271。

详细记录：

- `optimization-report/15-internal-linking.md`
- `optimization-report/16-permalink-and-share-state.md`
- `optimization-report/17-title-description-optimization.md`
- `optimization-report/18-open-graph-audit.md`
- `optimization-report/19-geo-entity-governance.md`
- `optimization-report/20-p1-test-report.md`

仍需后续处理：

- de/fr/pt/ru 本地化内容仍需母语者审核。
- Hub 正文可继续补充真实尺寸选择建议。
- Title/description 改动后的 CTR 需要新的 GSC 窗口验证。
- 个人作者、逐页更新时间和 sitemap `lastModified` 需要可靠数据源后再启用。

## 0.2 第四阶段持续增长状态（2026-12-09）

已建立：

- GSC/GA4 标准 CSV 导入和周报脚本。
- 修改前 2026-12-06 观察组基线。
- 每周一 09:00 Codex 监测 automation。
- ChatGPT、Gemini、Perplexity、Copilot 的 29 条固定 GEO Prompt。
- GEO 人工结果 CSV 和汇总脚本。
- 66 个 hub 的内容增强，平均可见字符从 682 提升到 1,264。
- de/fr/pt/ru 多语言问题清单和母语审核队列。
- 六个增长方向的公开 SERP 探针和功能机会分级。

当前 BLOCKED：

- Search Console、GA4、Bing Webmaster API。
- CrUX 字段数据。
- 四平台 AI 自动采样。
- 付费关键词/外链数据。

当前没有虚构搜索量、流量、排名或 AI 引用率。

最终验证：

- Unit tests：102 / 102。
- Playwright E2E：292 / 292。
- Production build：PASS。
- 66 hub 内容审计：平均 682 → 1,264 visible characters。
- SEO monitor：BASELINE_ONLY，21 条选定基线行。
- GEO monitor：BLOCKED，29 prompts，0 samples。

详细报告：

- `optimization-report/21-seo-monitoring-system.md`
- `optimization-report/22-geo-visibility-baseline.md`
- `optimization-report/23-shape-hub-content-audit.md`
- `optimization-report/24-multilingual-quality-audit.md`
- `optimization-report/25-growth-opportunity-research.md`
- `optimization-report/26-phase4-roadmap.md`

## 0.3 最终生产发布状态（2026-12-10）

实际部署：

- Branch：`main`
- Commit：`ce15e846bd7ae4cd0e4c0ba5a0b86bac7e485ab7`
- Vercel Deployment：SUCCESS
- Production：https://pixelcircle.online/

本地发布门禁：

- Unit tests：102 / 102。
- Playwright E2E：292 / 292。
- Build：PASS。
- 444 HTML、442 sitemap URLs。
- 66 / 66 hubs 非孤岛。
- Content fact、OG、JSON-LD、canonical、hreflang、llms 全部通过。

生产状态：

- P0、P1、P4 均已上线。
- Oval 15x7、Torus 21x4、Ellipsoid 15x11x7 生产 title 正确。
- llms 旧 404 和 every-size 声明已清除。
- 444 HTML、442 sitemap URLs、5,046 hreflang 保持一致。
- 11 语言首页、66 hub 代表页、尺寸页和博客生产返回正常。
- 390px 移动端无横向溢出，生成器功能正常。

详细发布审查：

- `optimization-report/27-production-release-report.md`

## 1. 执行结果

已完成：

- 检查 4 个指定 Skill 来源。
- 安装并验证 10 个直接相关 Skill。
- 完整阅读已安装 Skill 的核心说明和关键参考。
- 审计源码、构建产物和线上站点。
- 扫描 444 个 HTML 页面和 442 个 sitemap URL。
- 检查 canonical、hreflang、robots、sitemap、JSON-LD、内链和图片。
- 运行 95 个单元测试、Playwright E2E、构建、链接检查和 Lighthouse。
- 拉取公开竞品页面和 2026-12-09 SERP 探针。
- 创建完整审计报告。

第一轮审计没有修改网站业务代码。第二阶段已按审计结果完成 P0 事实与数据治理修复；具体变更和测试见 12–14 号报告。

## 2. Skill 结果

安装：

- `product-marketing`
- `seo-audit`
- `ai-seo`
- `programmatic-seo`
- `schema`
- `site-architecture`
- `competitor-profiling`
- `internal-linking`
- `seo-title-optimization`
- `seo-master`

不安装：

- `RankSpotAI/awesome-seo-agent-skills` 是目录，不是 Skill。
- 依赖付费 API 或 MCP 的 Ahrefs、DataForSEO、AI visibility 和 LinkDR Skill 本轮没有授权。
- 与本阶段无关的广告、邮件、社交、定价 Skill 没有安装。

详细来源、版本、许可证、路径和哈希见 `00-skill-inventory.md`。

## 3. 技术架构

- Next.js 16.3 App Router。
- React 19 + TypeScript 5。
- 全静态导出到 `out/`。
- Vercel 托管。
- 无业务后端、无账号、无数据库。
- 浏览器本地几何计算。
- 11 个 locale。
- 7 种形状和 3 种平面样式。

当前产物：

- 444 个 HTML。
- 442 个 sitemap URL。
- 319 个多语言尺寸页。
- 66 个形状中心页。
- 42 个博客索引/文章页。
- 11 个首页。
- 4 个信任页。
- 2 个 404。

## 4. 已验证的优势

- 初始 HTML 可读，不依赖客户端 hydration 获取主要内容。
- 442 / 442 个 sitemap URL 返回 200。
- Canonical 全部自指，0 mismatch。
- hreflang 5,046 个链接，0 reciprocity issue。
- Sitemap 0 重复、0 内部 404。
- 404 正常返回。
- 图片 alt 缺失 0。
- JSON-LD 语法全部有效。
- 7 个 AI/搜索 crawler UA 测试全部 200。
- 移动端无横向溢出。
- Lighthouse 移动端 SEO、Accessibility、Best Practices 均 1.00。
- LCP 和 CLS 实验室指标通过。
- 95 个单元测试全部通过。
- E2E 230 / 231 通过，唯一失败是测试过时。

## 5. 最严重的 10 个 SEO 问题

1. Oval、Ellipsoid、Torus 的标题、描述或 H1 维度错误或缺失。
2. de、fr、pt、ru 的 12 个博客页写错 Sphere 482 和 Dome 261。
3. `llms.txt` 和 `llms-full.txt` 有 404 链接和错误“every size”声明。
4. 66 个形状中心页没有任何内部入链。
5. 319 个尺寸页有 FAQPage，但 FAQ 不可见。
6. 66 个中心页正文只有 52 到 93 个词。
7. 69 个 title 超过 60 字符，20 页进入重复 title 组。
8. `og:url` 缺失 444 页，`og:type` 缺失 387 页，`og:image` 缺失 68 页。
9. 工具“永久链接”会为未生成尺寸复制 404 URL。
10. 最新 Search Console 联表显示 `circle generator` 570 impressions / 0 clicks / 平均 8.69；`cercle minecraft` 平均 1.40 但 0 clicks。

## 6. 最严重的 10 个 GEO 问题

1. AI 可读文件包含错误事实和死链。
2. 320 页结构化 FAQ 与可见内容不一致。
3. 同一尺寸页的 URL、title、H1、description 互相冲突。
4. 本地化博客的精确块数与生成器冲突。
5. 作者信号只有 Organization，没有可验证的人或审稿实体。
6. `dateModified`、页脚日期和代码提交时间不一致。
7. de、fr、pt、ru 内容明确是机器翻译且未审核。
8. 66 个中心页是孤岛，文本也不足以支撑可引用回答。
9. Organization、WebSite、App schema 缺少统一 `@id`。
10. AI Assistant 已出现 6 个高参与会话，但还没有 ChatGPT、Gemini、Perplexity、Copilot 的固定 prompt 复测。

## 7. 关键词机会

已验证或历史有证据：

- 西班牙语工具词。
- Circle 15/21/31/33/41/101 尺寸词。
- “How many blocks”问答。
- 俄语和葡语本地首页。
- Sphere、Dome、Oval 工具词。

高概率但搜索量未知：

- Minecraft sphere generator。
- Minecraft dome generator。
- Minecraft oval generator。
- Minecraft circle blueprint。
- Circle generator with layers。
- Circle generator with PNG download。

搜索结果当前表明：

- Bing 对英文主词的 CircleGen 可见度弱。
- Google 自动查询多次被封锁。
- `pixel circle minecraft` 被 Google Pixel 内容严重污染。

所有搜索量、难度、流量和排名数字都必须从真实数据源获取。详见 `05-keyword-research.md`。

## 8. 最新 GA4 / Search Console 联表

窗口：2026-11-09 至 2026-12-06。

- Active users：569。
- New users：565。
- Sessions：684。
- Events：4,289。
- Direct：497 sessions，engaged rate 8.65%。
- Organic Search：176 sessions，engaged rate 51.14%，平均互动 68.8 秒。
- AI Assistant：6 sessions，100% engaged，平均互动 415.8 秒。

数据质量警报：

- Singapore 有 365 active users，但 engaged sessions 为 0。
- Direct 事件很多但参与度低。
- 因此 569 active users 不能直接当成有效用户或市场规模。

Search Console landing-page 联表：

- 90 个页面行，合计 62 clicks / 3,909 impressions。
- `/ru/`：13 clicks / 360 impressions，平均排名 11.17。
- `/es/`：11 clicks / 384 impressions，平均排名 22.97。
- `/`：7 clicks / 984 impressions，平均排名 12.28。
- `/circle/33/`：4 clicks / 233 impressions，平均排名 7.17。
- `/fr/circle/33/`：3 clicks / 164 impressions，平均排名 2.44。
- `/it/circle/33/`：2 clicks / 44 impressions，平均排名 2.50。

Query 联表：

- 273 个可见 query 行，合计 11 clicks / 1,498 impressions。
- `circle generator`：0 clicks / 570 impressions，平均排名 8.69。
- `cercle minecraft`：0 clicks / 57 impressions，平均排名 1.40。
- `21x21 circle minecraft`：0 clicks / 13 impressions，平均排名 6.23。
- `33 diameter circle minecraft`：0 clicks / 11 impressions，平均排名 6.45。

这些数据表明下一阶段最明确的增长杠杆是“已有排名的页面提升 CTR”，而不是新增更多 URL。

## 9. 竞品可借鉴点

- Plotz：建筑 preset 和多形状入口。
- Mcgic：How to Use、Use Cases、Pro Tips、FAQ、Tutorials 的完整单页结构。
- Godlike.Host：核心关键词与 title/H1/URL 完全一致，公开强调 schematic。
- Donat：长期稳定 URL、简洁定位和品牌权威。
- CartoVoxel：逐行数量、厚度、填充和 PNG 的清晰价值。

CircleGen 应靠“准确数据、多语言尺寸页、逐层建造、透明算法”建立差异，不应靠自夸榜单或继续堆页。

## 10. 最值得优先执行的 10 项

1. 建立统一的 ShapeFacts 和 Dimensions 数据源。
2. 修正所有 Oval/Ellipsoid/Torus metadata。
3. 从 `generateShape()` 生成博客块数并修复 12 个本地化页。
4. 让 llms 自动引用 allowlist 和 sitemap，消灭死链。
5. 修 FAQ 可见性或删除 FAQPage。
6. 首页、尺寸页和指南连接 66 个中心页。
7. 修永久链接与完整 share state。
8. 重写 title/description，补 OG。
9. 审核 de/fr/pt/ru 内容并处理薄页面。
10. 排除 Singapore Direct 等疑似无效流量，补齐原始 GSC、Bing 和 CrUX 后重设增长目标。

## 11. 测试基线

| 项目 | 结果 |
|---|---|
| Unit tests | 95 / 95 pass |
| Build | pass |
| TypeScript after build | pass |
| Source lint | 0 errors，37 warnings |
| Default lint | fail，stale dirs |
| Internal links | 0 broken |
| Sitemap | 442 / 442 = 200 |
| E2E | 230 / 231 |
| Live mobile Lighthouse SEO | 1.00 |
| Live mobile Performance | 0.93 到 0.95 |
| Live mobile LCP | 1.0 到 1.1 s |
| Live mobile CLS | 0 |

## 12. 需要账号或外部数据

- Google Search Console 原始导出。
- Bing Webmaster Tools。
- CrUX / PageSpeed 字段数据。
- Google Keyword Planner、Ahrefs、Semrush 或 DataForSEO。
- Reddit、Pinterest、Minecraft 社区账号。
- ChatGPT、Gemini、Perplexity、Copilot 的可见性采集条件。

GA4 导出已由用户提供；更深的 GA4 细分、内部流量标记和事件验证仍需要属性权限。没有权限的部分已标记 BLOCKED，没有编造数据。

## 13. 最终判断

PixelCircle 的技术底座已经足够支撑增长。当前瓶颈是事实治理、内链、内容审核和测量体系，而不是框架能力或页面数量。

如果先修复 P0 问题，再连接中心页和提升本地化质量，现有 442 个 URL 就足以进入下一阶段。若在错误数据仍存在时继续扩页，只会把同一错误复制到更多语言和更多页面。
