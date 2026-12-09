# SEO + GEO Skill Inventory

审计日期：2026-12-09  
Codex Skill 目录：`C:\Users\ywb\.codex\skills`  
项目：`E:\myselfProject\mc\circle-generator`

## 1. 结论

本轮共安装 10 个可用 Skill，来源为 3 个真实 Agent Skills 仓库：

- `coreyhaines31/marketingskills`：7 个 SEO、GEO、结构化数据、站点架构和竞品研究 Skill。
- `Illyism/seo-skills`：2 个标题优化和内部链接 Skill。
- `shihabshahrier/seo-master-skill`：1 个整合式 SEO + GEO + AEO 实施手册。

`RankSpotAI/awesome-seo-agent-skills` 没有被安装。它不是 Skill 包，而是一个收录其他仓库的 Awesome List，仓库内没有可直接运行的 `SKILL.md`。

安装使用 Codex 官方 `skill-installer` 的 GitHub Skill 安装脚本，没有执行第三方安装脚本，没有读取或写入 API Key、Cookie 或登录凭据。

## 2. 候选仓库判断

| 仓库 | 类型 | 许可证 | 本轮提交 | 判断 | 处理 |
|---|---|---|---|---|---|
| [Illyism/seo-skills](https://github.com/Illyism/seo-skills) | 32 个独立 SEO Skill | MIT | `8611e46c9252823953d743c0ba5dc55e9d8c4649`，2026-12-03 | 真 Agent Skills，部分 Skill 依赖 Ahrefs、DataForSEO、LinkDR 或付费 MCP | 选择性安装 2 个 |
| [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) | 大而全的营销 Skill 库 | MIT | `911ac974ec2f6891e99622f6fa4b5233fde86878`，2026-12-08 | 真 Agent Skills，结构、参考文档和测试完善 | 选择性安装 7 个 |
| [shihabshahrier/seo-master-skill](https://github.com/shihabshahrier/seo-master-skill) | 单一的 SEO + GEO + AEO 综合 Skill | MIT | `7a3b3d5c6d6da28f4478e02341246e3dd5d4fd86`，2026-07-27 | 真 Skill，Next.js 和 AI 搜索内容有直接参考价值 | 安装 1 个 |
| [RankSpotAI/awesome-seo-agent-skills](https://github.com/RankSpotAI/awesome-seo-agent-skills) | Skill 和工具目录 | CC0 | `0fe3483b4f3ce92f255cc9883f5de7a68684a2ee`，2026-12-07 | 不是 Skill，只是导航和比较资料 | 不安装 |

## 3. 已安装 Skill

| Skill | 版本 | 文件数 | 安装位置 | 用途 | 本轮实际使用 |
|---|---:|---:|---|---|---|
| `product-marketing` | 2.2.3 | 3 | `C:\Users\ywb\.codex\skills\product-marketing` | 建立产品、用户、定位和竞品上下文 | 作为其他营销 Skill 的基础；项目尚无 `.agents/product-marketing.md` |
| `seo-audit` | 2.2.13 | 9 | `C:\Users\ywb\.codex\skills\seo-audit` | 技术 SEO、索引、国际化、标题、内链、E-E-A-T 审计 | 审计框架、国际化、标题和 GSC 诊断 |
| `ai-seo` | 2.13.1 | 17 | `C:\Users\ywb\.codex\skills\ai-seo` | GEO、AEO、AI 引擎可读性和 AI 引用 | 审计 `llms.txt`、FAQ 可见性、实体、机器可读文件 |
| `programmatic-seo` | 2.1.3 | 4 | `C:\Users\ywb\.codex\skills\programmatic-seo` | 大规模模板页、索引策略和薄内容控制 | 审计 319 个尺寸页和 66 个中心页 |
| `schema` | 2.0.5 | 3 | `C:\Users\ywb\.codex\skills\schema` | JSON-LD 类型选择、准确性和验证 | 审计 1,814 个 JSON-LD 块 |
| `site-architecture` | 2.1.3 | 6 | `C:\Users\ywb\.codex\skills\site-architecture` | 页面层级、导航、内链和孤岛页面 | 审计中心页与首页、尺寸页的关系 |
| `competitor-profiling` | 2.1.9 | 4 | `C:\Users\ywb\.codex\skills\competitor-profiling` | 公开竞品事实、推断和影响分层 | 研究 Donat、Plotz、Godlike、Mcgic 和 CartoVoxel |
| `internal-linking` | 1.0.0 | 2 | `C:\Users\ywb\.codex\skills\internal-linking` | 内链图、导航路径和孤岛修复方法 | 检查 444 个构建页面的入链图 |
| `seo-title-optimization` | 1.0.0 | 1 | `C:\Users\ywb\.codex\skills\seo-title-optimization` | Title、H1、SERP 意图和长度检查 | 审计 69 个超过 60 字符的标题 |
| `seo-master` | 仓库快照，MIT | 13 | `C:\Users\ywb\.codex\skills\seo-master` | Next.js、GEO、AEO、GSC 和结构化数据综合手册 | 校验 Next.js、AI 爬虫、canonical、FAQ 和交付方法 |

`seo-master` 仓库默认分支是 `master`，不是 `main`。第一次按默认 `main` 安装失败；改用官方安装器的 `--ref master` 后成功。失败原因已定位并解决。

## 4. 安装验证

每个目录均存在 `SKILL.md`，且通过 SHA-256 校验：

| Skill | `SKILL.md` SHA-256 |
|---|---|
| `product-marketing` | `8DBCCC22998B3CAC194C3509FA93D119163B82C9B0A1CE573E6737E5A5CCF555` |
| `seo-audit` | `FC03FF0FBB5823990862FF0280C14B13411AAAE65E60AF8F143C8EEE7879E701` |
| `ai-seo` | `F8A315F6177E5C9AE3FFDE7E28D033FC485BBFC463160319018DC2DC091DDC68` |
| `programmatic-seo` | `F59DCB0892FC615D6DF8F6DEBEDD6B08DE910AD220D5EC4A18E62F076A934C00` |
| `schema` | `673FA46BAD2F2D4649955C473B11778BD2D258317662DF670B31414E28725A84` |
| `site-architecture` | `0C71871AEA12689012B4D85AAAF24A4752D3F0E985603C4992D5C0BF0FCE57EA` |
| `competitor-profiling` | `EBE96D2A92094B6DA24B7B1BE489302DCD547F4AABF5B820778605CBB4EF741D` |
| `internal-linking` | `E1CA8BCB74AF458E87E904732746180C0E8ECADD0BF74F658168FF76DE803099` |
| `seo-title-optimization` | `6344E31D52ED684A410F9AF175914D941F2B530ADDA8DB5A6BDB9FC99792FAFB` |
| `seo-master` | `3E9945C68E635BC49021EFB1B361DC579B35A6AFD6B9ADEFDE9964D5F460282D` |

安装后的 Skill 会在下一次 Codex 会话中进入可调用列表。本轮已直接读取并应用其 `SKILL.md` 和相关参考文档。

## 5. 已阅读的关键参考

- `seo-audit/references/international-seo.md`
- `seo-audit/references/title-tags.md`
- `ai-seo/references/agent-readiness.md`
- `ai-seo/references/content-patterns.md`
- `ai-seo/references/multilingual-and-commerce.md`
- `programmatic-seo/references/playbooks.md`
- `competitor-profiling/references/templates.md`
- `competitor-profiling/references/tool-reference.md`
- `seo-master/references/framework-seo.md`
- `seo-master/references/technical-seo.md`
- `seo-master/references/structured-data.md`
- `seo-master/references/gsc-diagnostics-and-recovery.md`

## 6. 未安装的内容

| 范围 | 未安装原因 |
|---|---|
| `awesome-seo-agent-skills` | 没有 `SKILL.md`，只能作为其他 Skill 的发现目录 |
| `ahrefs-research`、`dataforseo-serp`、`aiseotracker`、`linkdr` | 需要外部付费账号或 MCP；本轮没有相应授权 |
| `seo-roast`、`on-page`、`google-search-console` | 与已安装的 `seo-audit`、`seo-master` 高度重叠，且未提供新的可执行数据源 |
| `block-ai-scrapers` | 与本阶段“提升 AI 可引用性”的目标冲突 |
| Ads、社媒、邮件、CRO、定价等 Skill | 与本轮 SEO + GEO 审计没有直接关系，避免重复和噪音 |

## 7. 后续使用建议

1. 下一次营销类会话先创建 `.agents/product-marketing.md`，把 PixelCircle/CircleGen 的产品定义、ICP、术语和竞品上下文固定下来。
2. 修复 P0 数据问题后，用 `seo-title-optimization` 批量重写标题和描述。
3. 用 `site-architecture` + `internal-linking` 修复 66 个零入链中心页。
4. 用 `schema` 复核 FAQ、Dataset、Organization 和 SoftwareApplication。
5. GSC 或 Bing Webmaster 数据接入后，再启用 `seo-audit` 的排名提升流程和 `competitor-profiling` 的量化竞品部分。
