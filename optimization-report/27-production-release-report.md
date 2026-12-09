# 27 Production Release Report

日期：2026-12-09  
审查对象：P0、P1、P4  
当前分支：`seo-p1-structure-growth`  
发布候选：`b7bd8d4a34ef210c2f395a6bac3a1c286bc3fbed`

## 1. Git 状态

已确认三个提交均存在，且线性继承：

```text
b7bd8d4 feat(seo): establish phase4 growth monitoring
0f19a03 feat(seo): improve P1 structure and search metadata
97c5799 fix(seo): establish P0 fact and data consistency
611ca41 feat(seo): cut crawl surface to the indexed set and add shape hubs
```

关系：

- P0 `97c5799` 是 P1 的祖先。
- P1 `0f19a03` 是 P4 的祖先。
- 当前分支比 `origin/main@611ca41` 多 3 个提交。
- 当前工作区在测试和审查阶段保持干净。

远端分支：

- `origin/main`：`611ca41`
- `origin/1.0`：`af9a675`，提交日期为 2026-08-13，明显不是当前主生产候选。

没有 force push，没有改写历史，没有修改分支保护。

## 2. Vercel 状态

生产域名：

- https://pixelcircle.online/
- HTTP 200
- `Server: Vercel`

查询结果：

- 本机没有 `.vercel/project.json`。
- `npx vercel whoami` 返回 `Logged out`。
- `vercel project ls` 和 `vercel ls` 因无凭据进入登录流程，随后因当前网络代理报 `fetch failed`。
- GitHub 直连也曾出现 `Failed to connect to github.com port 443 via 127.0.0.1`。

因此：

- 无法通过 Vercel 控制台/API确认 Production Branch 和部署 commit。
- 无法执行正式部署。
- 无法取得本次部署 ID、部署 URL 或构建日志。

可核对证据表明线上内容仍对应 P0 之前版本：

- `/oval/15/7/` 线上 title 仍是 `Minecraft 15x15 Oval Blueprint — 42 Blocks PNG`。
- `/torus/21/4/` 线上 title 仍是 `Minecraft 21x21 Torus Blueprint — 848 Blocks PNG`。
- 线上 `/llms.txt` 仍包含 `/torus/41/8/`、`/ellipsoid/25/17/11/` 和 `every size from 5 to 256`。
- 线上 `/circle/` 仍是 `Circle — all sizes`，没有 P1 的唯一化标题。
- 线上 hub 没有 P4 的建造步骤和示例事实。

这些是确定性内容标记，比缓存时间戳更可靠。

## 3. P0、P1、P4 上线状态

| Phase | 本地状态 | 生产状态 | 证据 |
|---|---|---|---|
| P0 facts | 已提交 | 未上线 | Oval/Torus 线上 title 仍错误，llms 旧事实仍存在 |
| P1 structure | 已提交 | 未上线 | Hub 标题仍是旧版，首页没有 P1 的唯一 title 覆盖 |
| P4 monitoring/content | 已提交 | 未上线 | 线上 hub 内容仍是旧版，没有 P4 建造步骤 |

结论：

- P0、P1、P4 均未上线。
- 当前生产更接近 `origin/main@611ca41`，但不能把它当作 Vercel 官方 commit 证据。

## 4. 本地发布测试

### Unit tests

```text
Test Files  8 passed (8)
Tests       102 passed (102)
```

### TypeScript

`npx tsc --noEmit`：PASS。

### ESLint

`npx eslint src scripts`：

- 0 errors。
- 37 warnings，主要是已有 `<img>` 优化提示和 3 个未使用变量提示。

### Production build

`npm run build`：

- PASS。
- 450 route-level static entries。
- 444 HTML pages。
- 442 sitemap URLs。
- 与发布前已知基线一致。

### Content fact check

`npm run test:content`：

```text
Content fact check passed: 444 HTML pages, 51 unique llms URLs, FAQ/metadata/schema checks clean.
```

### Internal links

- Broken internal links：0。
- Shape hubs：66。
- Orphan shape hubs：0。
- 每个 hub contextual inbound：3–14。

### P1 site audit

```json
{
  "auditedPages": 442,
  "internalLinks": 7886,
  "brokenLinks": 0,
  "jsonLdBlocks": 1880,
  "ogUrlCoverage": "442/442",
  "ogLocaleCoverage": "442/442",
  "ogTitleCoverage": "442/442",
  "ogDescriptionCoverage": "442/442",
  "ogTypeCoverage": "442/442",
  "ogImageCoverage": "442/442",
  "duplicateTitleGroups": 0,
  "duplicateDescriptionGroups": 0,
  "errors": []
}
```

### Sitemap / hreflang

```text
sitemap <loc>: 442
hreflang: 5046
404 sitemap loc: 0
404 sitemap hreflang: 0
404 HTML hreflang: 0
```

### Content scale

- 444 HTML。
- 442 sitemap URL。
- 319 indexable shape size pages。
- 66 shape hubs。
- 7 shapes。
- 11 locales。

### Playwright E2E

```text
total=292 pass=292 fail=0
```

覆盖：

- 7 shapes。
- 所有核心生成交互。
- 分享状态参数和重开恢复。
- Permanent-link allowlist 正反例。
- 444/442 结构回归。
- 66 hub 代表页内容检查。
- 11 语言切换。
- Desktop、tablet、390px mobile。
- Canonical、hreflang、FAQ、JSON-LD、llms、robots。

## 5. 生产只读验证

已请求生产页面：

- 11 个语言首页全部 200。
- Circle、Sphere、Dome、Oval、Torus、Ellipsoid 六个 hub 全部 200。
- 六个代表尺寸页全部 200。
- Blog、中文指南、西语博客全部 200。
- Sitemap 200。
- Robots 200。
- llms.txt 200。
- llms-full.txt 200。
- `/sphere/25/` 404，符合静态 allowlist。
- `/?t=torus&d=33&tb=6` 200。

移动端 390px：

- 首页、`/zh/`、`/circle/15/`、`/circle/` 的 `scrollWidth` 与 viewport 均为 390。
- 首页生成器控件可渲染。
- 代表尺寸页可渲染。

生产结果判定：

- 当前生产基础可用。
- 当前生产仍包含已知 P0/P1 内容问题。
- 不能宣布本次 SEO 修复已发布。

## 6. 部署结论

发布状态：

```text
BLOCKED
```

原因：

1. Vercel CLI 未登录。
2. 无 VERCEL_TOKEN、项目 ID 或本地 Vercel 项目关联。
3. 当前网络代理无法完成 Vercel/GitHub 登录和远端连接。
4. 无法安全确认 Production Branch 和 Production deployment commit。

没有执行：

- 未 merge 到 `main`。
- 未 push。
- 未触发 Vercel deployment。
- 未修改域名、项目设置或分支保护。

## 7. 安全上线方案

`origin/main@611ca41` 是当前发布候选的祖先，因此合并可 fast-forward：

```powershell
git switch main
git merge --ff-only seo-p1-structure-growth
git push origin main
```

前提：

- GitHub 凭据和网络恢复。
- Vercel Production Branch 确认为 `main`。
- Vercel 项目已登录。

然后执行：

```powershell
npx vercel@latest --prod
npx vercel@latest ls
```

部署后必须再次对生产检查：

- `/oval/15/7/` title 为 `15x7`。
- `/torus/21/4/` title 包含 `21x4`，不再显示 `21x21`。
- `/llms.txt` 不含 `/torus/41/8/` 和 `/ellipsoid/25/17/11/`。
- `/circle/` title 为 `Minecraft Circle — all sizes`。
- 66 hub 有入链和建造步骤。
- `/sphere/25/` 不提供 Permanent link。
- Sitemap 442、hreflang 5046。
- Canonical、JSON-LD、OG 无回归。

## 8. 回滚方案

当前没有部署，所以无需回滚。

授权部署后若出现阻断问题：

1. 在 Vercel 保存部署前 Production Deployment ID。
2. 使用 Vercel Dashboard 的 Instant Rollback 切回该 deployment。
3. 或使用：

```powershell
npx vercel@latest rollback <previous-production-deployment-url>
```

4. 如果必须回退 Git，使用普通 revert commit，不 force push。

不建议使用 reset 或改写远端历史。

## 9. 未解决问题

- Vercel 未登录。
- 当前代理阻断 GitHub/Vercel 网络。
- Production Branch 未由 Vercel 官方配置确认。
- de/fr/pt/ru 母语审校未完成。
- GSC/Bing/GA4/CrUX 自动化 API 仍 BLOCKED。
- ChatGPT/Gemini/Perplexity/Copilot 四平台可见性仍 0 samples。
- P4 内容改动需要上线后重新走 GSC 观察窗口。

## 10. 下一阶段建议

1. 用户完成 Vercel 登录，并确认 Production Branch。
2. 恢复 GitHub 443 连接或使用已认证 GitHub connector。
3. 执行 fast-forward merge 和 push。
4. 等待 Vercel `READY`，记录 deployment URL/ID。
5. 按本报告第 7 节做生产标记检查。
6. 完成 de/fr/pt/ru 母语审校。
7. 导入完整 GSC/GA4 数据，再启动 4 周观察窗口。
