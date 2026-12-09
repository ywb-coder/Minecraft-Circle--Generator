# 27 Production Release Report

日期：2026-12-10  
生产分支：`main`  
实际部署 commit：`ce15e846bd7ae4cd0e4c0ba5a0b86bac7e485ab7`  
发布状态：SUCCESS

## 1. Git 发布结果

三个优化阶段已线性包含在生产 commit：

```text
ce15e84 chore: refresh monitoring snapshots
5703828 docs: add production release review
b7bd8d4 feat(seo): establish phase4 growth monitoring
0f19a03 feat(seo): improve P1 structure and search metadata
97c5799 fix(seo): establish P0 fact and data consistency
611ca41 feat(seo): cut crawl surface to the indexed set and add shape hubs
```

已确认：

- P0 `97c5799` 是 P1 的祖先。
- P1 `0f19a03` 是 P4 的祖先。
- P4 `b7bd8d4` 包含发布候选代码。
- `5703828` 和 `ce15e84` 只增加发布审查文档和监测快照。
- `main` 从 `611ca41` fast-forward 到 `ce15e84`。
- 远端 `origin/main` 已更新到 `ce15e84`。
- 发布时把 P1/P4 分支也推送到了 `origin/seo-p1-structure-growth`。
- 没有 force push，没有 rewrite history，没有修改分支保护。

## 2. Vercel 部署状态

- Production Branch：`main`
- 自动部署触发：成功
- GitHub Vercel status：`success`
- 状态描述：`Deployment has completed`
- Production domain：https://pixelcircle.online/
- Deployment URL：
  https://minecraft-circle-generator-ijxnpcjrf-galaxys-projects-3a71cd66.vercel.app
- Vercel dashboard：
  https://vercel.com/galaxys-projects-3a71cd66/minecraft-circle-generator/5veLtX3GwH9cByy3gWqyFxkoHA2J
- GitHub deployment ID：`8415043107`

生产域名返回 HTTP 200，并正确带有 Vercel 响应头及生产 CSP/redirect 配置。

## 3. P0、P1、P4 上线确认

| Phase | 状态 | 生产证据 |
|---|---|---|
| P0 facts | 已上线 | Oval/Torus/Ellipsoid 维度正确，llms 旧事实已消失 |
| P1 structure | 已上线 | Hub 标题唯一化，首页 title 已更新，allowlist 永久链接生效 |
| P4 monitoring/content | 已上线 | Hub 含 Key facts、建造步骤和 P4 内容 |

关键生产标记：

- `/oval/15/7/` title：`Minecraft 15x7 Oval Blueprint — 42 Blocks PNG | CircleGen`
- `/torus/21/4/` title：`Minecraft 21x4 Torus Blueprint — 848 Blocks PNG | CircleGen`
- `/ellipsoid/15/11/7/` title：`Minecraft 15x11x7 Ellipsoid Blueprint — 184 Blocks PNG | CircleGen`
- `/circle/` title：`Minecraft Circle — all sizes | CircleGen`
- `/llms.txt` 不再包含 `/torus/41/8/`。
- `/llms.txt` 不再包含 `/ellipsoid/25/17/11/`。
- `/llms.txt` 不再包含 `every size from 5 to 256`。
- `/llms.txt` 包含真实示例 `/torus/21/4/` 和 `/ellipsoid/15/11/7/`。

## 4. 本地发布测试

发布候选 commit：`ce15e84`

| Test | Result |
|---|---|
| Unit tests | 102 / 102 PASS |
| TypeScript | PASS |
| ESLint | 0 errors, 37 existing warnings |
| Production build | PASS |
| HTML pages | 444 |
| Sitemap URLs | 442 |
| Playwright E2E | 292 / 292 PASS |
| Content fact check | PASS |
| Internal links | 0 broken |
| Shape hubs | 66 / 66 non-orphan |
| JSON-LD | 1,880 blocks, valid |
| Open Graph | 442 / 442 for all six checked fields |

## 5. 生产环境验证

### 首页和语言版本

以下页面全部返回 HTTP 200：

- `/`
- `/de/`
- `/es/`
- `/fr/`
- `/pt/`
- `/tr/`
- `/it/`
- `/ru/`
- `/pl/`
- `/id/`
- `/zh/`

### Shape hubs

以下 hub 全部返回 HTTP 200：

- `/circle/`
- `/sphere/`
- `/dome/`
- `/oval/`
- `/torus/`
- `/ellipsoid/`

`/circle/` 已确认包含：

- Key facts。
- 尺寸表。
- 建造步骤。
- 35 个内部链接。

### 代表尺寸页

以下页面全部返回 HTTP 200：

- `/circle/15/`
- `/sphere/15/`
- `/dome/15/`
- `/oval/15/7/`
- `/torus/21/4/`
- `/ellipsoid/15/11/7/`

生产 `/circle/15/`：

- canonical 自指。
- 12 个 hreflang。
- 10 个 JSON-LD block。
- FAQPage 存在。

### 博客

- `/blog/`
- `/blog/minecraft-circle-guide/`
- `/es/blog/`

均为 HTTP 200。

### Sitemap / robots / llms

- `/sitemap.xml`：200，442 `<loc>`，5,046 hreflang links。
- `/robots.txt`：200，包含 sitemap 和 AI crawler allow 规则。
- `/llms.txt`：200，旧错误已清除。
- `/llms-full.txt`：200。

### 分享和永久链接

- `/sphere/25/`：HTTP 404。
- `/?t=torus&d=33&tb=6`：HTTP 200。
- 生产 query-state 可恢复 torus tube、坐标、zoom 和 layer。
- 桌面版 Torus 21/4 显示 Permanent link。
- 桌面版 Sphere 25 不显示 Permanent link。

### 移动端和生成器

390px 生产验证：

- 首页 `scrollWidth === innerWidth === 390`。
- 中文首页无横向溢出。
- 生成器控件渲染。
- 首页有 137 个按钮和 15 个输入控件。
- 代表尺寸页正常渲染。

## 6. 未解决问题

- de/fr/pt/ru 仍需母语审校。
- GSC/GA4/Bing/CrUX API 仍需授权。
- ChatGPT/Gemini/Perplexity/Copilot GEO 基线仍为 0 samples。
- P4 内容改动的 SEO 效果需要 2–4 周完整数据观察。
- ESLint 仍有 37 个非阻断 warning，主要是已有 `<img>` 建议。

## 7. 回滚方案

上一个生产 commit：

```text
611ca417bed099f49636b397487f3c526629e2ef
```

上一个 Production Deployment：

```text
https://minecraft-circle-generator-4zbsl96ad-galaxys-projects-3a71cd66.vercel.app
```

GitHub deployment ID：`8076373795`

需要回滚时：

1. 在 Vercel Dashboard 使用 Instant Rollback 指向上述 deployment。
2. 或执行：

```powershell
npx vercel@latest rollback https://minecraft-circle-generator-4zbsl96ad-galaxys-projects-3a71cd66.vercel.app
```

3. Git 修复使用普通 revert commit，禁止 force push。

## 8. 下一阶段建议

1. 保存本次生产基线并导入完整 GSC/GA4 数据。
2. 完成四个本地化语言的母语审校。
3. 运行四平台 GEO 固定 Prompt，至少 3 次重复。
4. 观察 P0/P1/P4 后 4 个完整周的 query/page CTR 和 position。
5. 基于真实数据决定 Hub 深度内容、layer permalink、材料导出和 Print/PDF 的优先级。
