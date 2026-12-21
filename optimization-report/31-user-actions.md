# 31 · yang 待办清单（Muse 做不了、必须你本人做的事）

站点：PixelCircle（https://pixelcircle.online），Minecraft 圆形/形状生成器，11 个语言，西语/俄语/法语是重要流量。
背景：SEO 第 1–2 轮优化 + 方块数修正 + IndexNow 已打包成一个 PR，等你审合并（第 1 项）。其余各项是账号注册、平台提交、母语审核这类必须本人出面的事，文案都已写好，照粘贴即可。

**建议顺序**：1（合并 PR）→ 2、3（Bing/Yandex，合并后做）→ 5、6（目录站与 Wiki，越早提交越早排队）→ 4（Pinterest）→ 7、8、9（持续项）。
一次性投入约 2.5–3.5 小时（不含 Pinterest 24 条 Pin 全发完）。

---

## 1. 先授权 GitHub，再审并合并 PR

- **卡点说明**：Muse 的 GitHub 连接目前对仓库只有读权限，建分支被 GitHub 拒绝（403），所以 PR 还没提上去。分支和全部改动都在 Muse 本地仓库，补丁包在 `~/workspace/projects/pixelcircle-seo-next-round.patch`，PR 描述已写好在 `optimization-report/33-pr-description.md`。
- **做什么（二选一）**
  - **A（推荐，2 分钟）**：打开 https://github.com/apps/meta-muse-ai/installations/new ，把 `Minecraft-Circle--Generator` 选进 Muse 可访问的仓库并确认。完成后告诉 Muse，Muse 立刻推分支、提 PR、并顺手把两个 awesome-list 外链 PR 一起提了，你只审合并。
  - **B（自己推）**：在你电脑的仓库里执行 `git checkout -b seo/next-round-20261221 && git am pixelcircle-seo-next-round.patch && git push -u origin seo/next-round-20261221`，然后在 GitHub 网页点 Compare & pull request，描述粘贴 33 号文件内容。
  1. 打开 PR（A 路线由 Muse 发链接；B 路线是你刚建的）
  2. 重点看三处，不用逐行读代码：
     - PR 描述里的改动清单（标题/描述改了哪些页、方块数修正、IndexNow 接入）；
     - 标题前后对照表：确认英文/西语/法语标题读起来正常、没有关键词堆砌；
     - 测试结果：构建与测试应为全绿（442 个页面标题唯一、最长 60 字符）。
  3. 没问题点 **Merge pull request** → **Confirm merge**。
  4. 合并后 Vercel 自动部署：打开 https://vercel.com 登录 → 项目 → Deployments，确认最新一条状态变 **Ready**（约 1–3 分钟）；再打开 https://pixelcircle.online 和 https://pixelcircle.online/es/ 各刷新一次，确认页面正常、标题已更新。
  5. 合并后跑一次形状图重渲染并提交：`npm run build && npm run render-pngs`，然后 `git add public/shape-pngs && git commit -m "chore: regenerate shape PNGs" && git push`（截图还是旧轮廓，大直径图与新计数不一致；二进制文件没法跟 PR 一起推）。约 10 分钟。
  6. **合并后 3–4 周内冻结标题**：不要再改任何页面的 title/description。搜索引擎需要这段时间重新抓取和评估 CTR，中途再改就分不清哪次改动起作用。内容正文、内链可以动，标题不动。
- **预计时间**：15 分钟。
- **完成后告诉 Muse**：合并时间（哪天几点）+ Vercel 是否 Ready。Muse 据此定 3–4 周后的数据复盘日，并开始 IndexNow 提交验证。

## 2. Bing Webmaster Tools（从 GSC 导入）

Bing 索引同时喂给 Copilot 和部分 AI 搜索，值得单独接。

- **做什么**
  1. 打开 https://www.bing.com/webmasters ，用 Microsoft 账号登录（没有就用邮箱注册一个）。
  2. 选 **Import from Google Search Console**（从 GSC 导入）→ 登录你 GSC 用的 Google 账号 → 授权 → 勾选 `pixelcircle.online` → Import。导入会自动完成验证，不用再加 meta 标签。
  3. 导入完成后进左侧 **Sitemaps** → 输入 `https://pixelcircle.online/sitemap.xml` → Submit。
  4. 顺手看一眼 **URL Inspection**，随便查首页，确认状态正常。
- **预计时间**：10 分钟。
- **完成后告诉 Muse**：导入成功与否 + sitemap 状态（Success / 处理中）。之后 Bing 的索引和点击数据 Muse 会纳入复盘。

## 3. Yandex Webmaster（俄语流量入口）

俄语页是现在点击第三的语言（近 3 个月 71 点击），Yandex 是俄语区主力搜索引擎，必须接。

- **做什么**
  1. 打开 https://webmaster.yandex.com ，注册/登录 Yandex 账号（可用邮箱注册）。
  2. **Add site** → 输入 `https://pixelcircle.online`。
  3. 验证方式选 **HTML file** 或 **Meta tag** 任意一种，**把页面上给出的文件名+内容（或 meta 标签整行）发给 Muse**，Muse 加进站点并随下一次部署上线，你不用自己改代码。等 Muse 回复“已上线”后，再回 Yandex 点 **Verify**。
  4. 验证通过后进 **Indexing → Sitemap files** → 添加 `https://pixelcircle.online/sitemap.xml` → Add。
- **预计时间**：注册+添加 10 分钟；验证等部署，隔天点一下确认。
- **完成后告诉 Muse**：先发验证代码（文件名/meta 整行），验证通过后再说一声 + sitemap 是否被接受。

## 4. Pinterest（图片搜索流量，蓝图图天然适合）

- **做什么**
  1. 打开 https://www.pinterest.com/business/create/ 创建商家账号（Business account），名称用 `PixelCircle`，网站填 `https://pixelcircle.online`。
  2. **认领域名**：Settings → Claimed accounts → Claim website。给出的验证方式（meta 标签/HTML 文件）发给 Muse 加进站点，上线后回 Pinterest 点 Verify。认领后 Pin 会显示你的头像和域名，可信度高很多。
  3. 建 3 个画板（Boards）：`Minecraft Circle Blueprints`、`Círculos Minecraft — Planos`、`Cercles Minecraft — Plans`。
  4. 发 Pin：每条 Pin 的图片 = 打开对应尺寸页，下载页面上的蓝图 PNG（2:3 竖图最佳；蓝图是方图也可直接用，Pinterest 会裁切显示但点击看全图）。标题、描述、链接照下面粘贴。
  5. 节奏：别一天发完 24 条。每天 2–3 条、英/西/法轮着发，约 10 天发完；之后每周补 2–3 条新尺寸或球体/穹顶图。
- **预计时间**：建号+认领 20 分钟；每条 Pin 约 2 分钟，24 条分 10 天发。
- **完成后告诉 Muse**：账号主页链接 + 域名认领是否成功。之后 Muse 复盘 GA4 时看 Pinterest 引流。

### Pin 文案（直接粘贴）

**EN — 画板 Minecraft Circle Blueprints**

| 标题 | 描述 | 链接 |
|---|---|---|
| Minecraft 15x15 Circle Blueprint — 40 Blocks | Free 15x15 Minecraft circle blueprint with exact block count (40 blocks). Download the PNG grid and build it block by block. No sign-up. | https://pixelcircle.online/circle/15/ |
| Minecraft 21x21 Circle Blueprint — 56 Blocks | Free 21x21 Minecraft circle blueprint, 56 blocks exactly. Pixel grid PNG + layer plan for towers, arenas and round bases. No sign-up. | https://pixelcircle.online/circle/21/ |
| Minecraft 25x25 Circle Blueprint (Free PNG Grid) | Free 25x25 Minecraft circle blueprint with exact block count. Download the PNG grid, or export SVG/CSV/JSON and /setblock commands. | https://pixelcircle.online/circle/25/ |
| Minecraft 31x31 Circle Blueprint (Free PNG Grid) | Free 31x31 Minecraft circle blueprint, block-by-block grid with exact counts. Great for castle towers and round walls. No sign-up. | https://pixelcircle.online/circle/31/ |
| Minecraft 33x33 Circle Blueprint — 92 Blocks | Free 33x33, 92 blocks exactly. PNG grid + layer plan, plus oval, sphere, dome and torus generators. | https://pixelcircle.online/circle/33/ |
| Minecraft 41x41 Circle Blueprint (Free PNG Grid) | Free 41x41 Minecraft circle blueprint with exact block count and downloadable PNG grid. Works for Java and Bedrock builds. | https://pixelcircle.online/circle/41/ |
| Minecraft 51x51 Circle Blueprint (Free PNG Grid) | Free 51x51 Minecraft circle blueprint, block-by-block pixel grid. Export PNG, SVG, CSV, JSON or /setblock commands. No sign-up. | https://pixelcircle.online/circle/51/ |
| Minecraft 101x101 Circle Blueprint (Free PNG Grid) | Free 101x101 Minecraft circle blueprint for mega bases and arenas. Exact block count, PNG grid and layer plans. No sign-up. | https://pixelcircle.online/circle/101/ |

**ES — 画板 Círculos Minecraft — Planos**

| 标题 | 描述 | 链接 |
|---|---|---|
| Círculo Minecraft 15x15 — Plano de 40 bloques | Plano gratis de círculo Minecraft 15x15 con conteo exacto: 40 bloques. Descarga la cuadrícula PNG y construye bloque a bloque. Sin registro. | https://pixelcircle.online/es/circle/15/ |
| Círculo Minecraft 21x21 — Plano de 56 bloques | Plano gratis de círculo Minecraft 21x21, 56 bloques exactos. Cuadrícula PNG y plan por capas para torres y bases redondas. Sin registro. | https://pixelcircle.online/es/circle/21/ |
| Círculo Minecraft 25x25 — Plano PNG gratis | Plano gratis de círculo Minecraft 25x25 con conteo exacto de bloques. Exporta PNG, SVG, CSV, JSON o comandos /setblock. | https://pixelcircle.online/es/circle/25/ |
| Círculo Minecraft 31x31 — Plano PNG gratis | Plano gratis de círculo Minecraft 31x31, cuadrícula bloque a bloque. Ideal para torres de castillo y murallas redondas. Sin registro. | https://pixelcircle.online/es/circle/31/ |
| Círculo Minecraft 33x33 — Plano de 92 bloques | Plano gratis de círculo Minecraft 33x33, 92 bloques exactos. Cuadrícula PNG, plan por capas y generadores de esfera y cúpula. | https://pixelcircle.online/es/circle/33/ |
| Círculo Minecraft 41x41 — Plano PNG gratis | Plano gratis de círculo Minecraft 41x41 con conteo exacto y cuadrícula PNG descargable. Sirve para Java y Bedrock. | https://pixelcircle.online/es/circle/41/ |
| Círculo Minecraft 51x51 — Plano PNG gratis | Plano gratis de círculo Minecraft 51x51, cuadrícula píxel a píxel. Exporta PNG, SVG, CSV, JSON o comandos /setblock. Sin registro. | https://pixelcircle.online/es/circle/51/ |
| Círculo Minecraft 101x101 — Plano PNG gratis | Plano gratis de círculo Minecraft 101x101 para megabases y arenas. Conteo exacto, cuadrícula PNG y planes por capas. Sin registro. | https://pixelcircle.online/es/circle/101/ |

**FR — 画板 Cercles Minecraft — Plans**

| 标题 | 描述 | 链接 |
|---|---|---|
| Cercle Minecraft 15x15 — Plan de 40 blocs | Plan gratuit de cercle Minecraft 15x15 avec nombre exact de blocs : 40. Téléchargez la grille PNG et construisez bloc par bloc. Sans inscription. | https://pixelcircle.online/fr/circle/15/ |
| Cercle Minecraft 21x21 — Plan de 56 blocs | Plan gratuit de cercle Minecraft 21x21, 56 blocs exactement. Grille PNG et plan par couches pour tours et bases rondes. Sans inscription. | https://pixelcircle.online/fr/circle/21/ |
| Cercle Minecraft 25x25 — Plan PNG gratuit | Plan gratuit de cercle Minecraft 25x25 avec nombre exact de blocs. Exportez en PNG, SVG, CSV, JSON ou commandes /setblock. | https://pixelcircle.online/fr/circle/25/ |
| Cercle Minecraft 31x31 — Plan PNG gratuit | Plan gratuit de cercle Minecraft 31x31, grille bloc par bloc. Parfait pour tours de château et murs ronds. Sans inscription. | https://pixelcircle.online/fr/circle/31/ |
| Cercle Minecraft 33x33 — Plan de 92 blocs | Plan gratuit de cercle Minecraft 33x33, 92 blocs exactement. Grille PNG, plan par couches, plus sphère et dôme. | https://pixelcircle.online/fr/circle/33/ |
| Cercle Minecraft 41x41 — Plan PNG gratuit | Plan gratuit de cercle Minecraft 41x41 avec nombre exact de blocs et grille PNG téléchargeable. Java et Bedrock. | https://pixelcircle.online/fr/circle/41/ |
| Cercle Minecraft 51x51 — Plan PNG gratuit | Plan gratuit de cercle Minecraft 51x51, grille pixel par pixel. Export PNG, SVG, CSV, JSON ou commandes /setblock. Sans inscription. | https://pixelcircle.online/fr/circle/51/ |
| Cercle Minecraft 101x101 — Plan PNG gratuit | Plan gratuit de cercle Minecraft 101x101 pour méga-bases et arènes. Nombre exact de blocs, grille PNG et plans par couches. Sans inscription. | https://pixelcircle.online/fr/circle/101/ |

## 5. 目录站提交：SaaSHub + Uneed + Product Hunt

三个站共用下面这套英文文案。注意：**不要提 .schem 导出**（还没做，写了就是虚假宣传）。

**通用文案（直接粘贴）**

- Name: `PixelCircle`
- Tagline（≤60 字符）: `Free Minecraft circle & shape blueprints, no sign-up`
- Website: `https://pixelcircle.online`
- Description:

> PixelCircle is a free, open-source Minecraft shape generator. Pick a diameter and get a block-by-block blueprint for circles, ovals, spheres, domes, toruses, ellipsoids and arcs — with the exact block count before you place a single block, plus layer-by-layer plans for 3D shapes. Export as PNG, SVG, CSV or JSON, or copy ready-to-paste /setblock commands. No sign-up, works in the browser, available in 11 languages, for both Java and Bedrock builds.

- Categories（按各站选项选最接近的）: `Gaming Tools` / `Minecraft` / `Design Tools` / `Developer Tools` / `Free Tools`
- Pricing: `Free`（无付费版、无注册）
- 截图：首页生成器界面 1 张 + 一个尺寸页蓝图 1 张 + 球体分层图 1 张，浏览器截图即可。

**逐站步骤**

1. **SaaSHub**：打开 https://www.saashub.com → 右上 Submit / Add product → 填上面文案。免费收录，审核约几天到两周。
2. **Uneed**：打开 https://www.uneed.best → Submit your product → 填文案。**免费队列很长（通常排几周到几个月）**，所以越早提交越好；付费插队不值得，别买。提交完就不用管，上线会有邮件通知。
3. **Product Hunt**：打开 https://www.producthunt.com → 注册账号（建议提前几天注册、完善头像和简介，新号当天发布权重低）→ 上线前在 https://www.producthunt.com/posts/new 填好草稿（文案同上，Tagline 用上面那句，首条评论写一句你为什么做这个工具：自己建圆形塔楼数格子数到崩溃之类，真事即可）。**发布日选周二至周四**（流量最高，周一和周末低），太平洋时间 00:01 上线——换算北京时间是下午 15:01/16:01（夏令时/冬令时），发布当天守着回复评论即可，不用刷票（PH 查刷票很严）。
- **预计时间**：SaaSHub 15 分钟，Uneed 15 分钟，PH 建号+草稿 30 分钟 + 发布日回评论。
- **完成后告诉 Muse**：三个站各自的提交状态/上线链接（PH 发发布日期）。Muse 把链接登记进外链台账，后续复盘看引流。

## 6. Minecraft Wiki 讨论页提议（外链 + AI 引用源）

Wiki 的 Tutorials/Creating shapes 页是 AI 回答“怎么做圆形”时最常引用的来源之一。**只能在讨论页提议、披露利益关系，不能自己往正文加链接**（会被当广告回滚，还可能封号）。

- **做什么**
  1. 打开 https://minecraft.wiki 注册账号（建议先做几个无争议的小编辑攒信誉，如修错别字；新号直接发外链提议容易被拒）。
  2. 打开讨论页 https://minecraft.wiki/w/Tutorials_talk:Creating_shapes → 点 **Add topic / 新话题**。
  3. 标题粘贴：`External tool suggestion: PixelCircle shape generator (affiliation disclosed)`
  4. 正文粘贴下面这段（已含利益披露，不要删）：

> Hi all — disclosure first: I'm the developer of PixelCircle (https://pixelcircle.online), so I have a conflict of interest here and won't edit the article myself.
>
> The tutorial explains the geometry of circles and spheres well, but readers still have to work out block placement by hand for each diameter. PixelCircle is a free, open-source, no-sign-up generator that produces block-by-block blueprints for circles, ovals, spheres, domes, toruses, ellipsoids and arcs, with exact block counts, layer plans, and PNG/SVG/CSV/JSON exports plus /setblock commands. It's available in 11 languages.
>
> If editors think an external-tools link would help readers, I'd be grateful if someone uninvolved could add it where appropriate. Happy to answer questions about how the shapes are calculated. Thanks for considering it.

  5. 发出后等编辑回复，不要催、不要换号顶帖。被拒也正常，不申诉、不硬加。
- **预计时间**：注册+发帖 20 分钟。
- **完成后告诉 Muse**：讨论页话题链接。Muse 定期看回复状态；若被采纳，登记外链。

## 7. GEO 采样：AI 平台是否提到/引用 PixelCircle

现有 29 条固定问题（`monitoring/geo/prompts.csv`），要在 ChatGPT / Gemini / Perplexity / Copilot 四个平台各问 3 遍（AI 回答有随机性，1 遍不算数），共 348 次提问。

- **分工（先说清）**
  - **Muse 能做的**：未登录状态下能公开访问的采样（如 Perplexity、Copilot 的公开入口）Muse 可以代跑一部分，并负责整理成表、出结论。
  - **必须你做的**：需要登录账号的平台（ChatGPT、Gemini 等）用你的账号问。Muse 不碰你的账号密码。
  - 建议节奏：每两周一轮全量太重；先做一轮基线（348 次分 2–3 天问完，每次复制问题→粘贴→把回答全文贴回表格），之后每月抽查核心 10 条。
- **记录列（照这个记，Muse 已备模板 `monitoring/geo/results-template.csv`）**：
  日期、平台、模型、国家/地区、语言、是否登录、问题编号（prompt_id）、第几遍（repeat 1–3）、回答全文、是否提到 PixelCircle、是否引用 pixelcircle.online 链接、引用的全部 URL、提到的竞品、事实是否正确、事实错误点、备注。
- **预计时间**：你负责的部分约 1.5–2 小时/轮（分几天做）；Muse 部分不占你时间。
- **完成后告诉 Muse**：把填好的表格（或回答原文打包）发回。Muse 出“提及率/引用率/竞品对比”结论，并决定下一轮内容补什么。

## 8. 母语审核（法语指南 + de/fr/pt/ru 博客）

机翻内容现在标着“机器翻译”，母语者过一遍才能去掉标记、也更抗搜索引擎的质量评估。清单已在 `monitoring/i18n/translation-review.csv`。

- **要审的内容**
  1. **法语首页指南**（/fr/ 新增的 FrenchGuide 段：“Comment faire un cercle parfait dans Minecraft”）：合并 PR 前最好先审，至少确认没有明显语法/术语错误。
  2. **de / fr / pt / ru 四个语言的博客指南**：每语 6 篇，共 24 篇，现为机翻。
  3. 清单里 de 的两条祈使句风格问题（sphere/dome 步骤）一并确认。
- **怎么做**：你本人不用审（你不会这四门语言）。找母语者的路子按成本排：① Fiverr/Upwork 找母语校对，按篇付费，24 篇约几百元；② 语言交换社区（Reddit r/language_exchange、Discord 语言服务器）免费但慢、质量不稳；③ 先只审 fr（法语流量在涨、指南刚上线），de/pt/ru 等流量起来再审。
- **预计时间**：你只负责下单和转交文件，约 30 分钟；校对周期几天。
- **完成后告诉 Muse**：审完的文本发回（标注哪篇、改了哪句即可）。Muse 落进代码、去掉机翻标记、更新审核清单状态。

## 9. GSC / GA4 数据导出（每两周一次，固定动作）

没有 API（你已决定不用），靠导出文件喂复盘。**每两周一次**，和标题冻结期（第 1 项）对齐：合并后第 2 周导一次看趋势，第 4 周导一次做正式复盘。

- **做什么**
  1. **GSC**（https://search.google.com/search-console）：效果（Performance）→ 日期选“过去 3 个月”→ 右上导出（Export）→ 下载 CSV（查询、页面、国家、设备四张表都要，导出包里都有）；再到索引（Indexing）→ 网页 → 导出已索引/未索引数据。
  2. **GA4**（https://analytics.google.com）：报告 → 流量获取（Traffic acquisition）→ 日期过去 90 天 → 分享/导出 CSV；再导一份“网页和屏幕”（Pages and screens）90 天数据。注意：上次 GA4 的 CSV 没捕获成功，只有屏幕数字——这次导出后打开文件确认有数据行再发。
  3. 文件原样发给 Muse，不用改名、不用整理。
- **预计时间**：每次 10 分钟。
- **完成后告诉 Muse**：文件发过来即可，并说一句导出日期。Muse 出对比复盘：标题改动后的 CTR、es/fr/ru 走势、索引数变化、AI 引流会话，并给下一轮优化清单。

---

### 完成情况回执（做完一项跟 Muse 说一项）

| # | 事项 | 你要回的话 |
|---|---|---|
| 1 | 合并 PR | 合并时间 + Vercel Ready 没 |
| 2 | Bing | 导入成功没 + sitemap 状态 |
| 3 | Yandex | 先发验证代码，通过后再报 sitemap 状态 |
| 4 | Pinterest | 账号链接 + 域名认领成功没 |
| 5 | SaaSHub/Uneed/PH | 各自提交状态/链接，PH 报发布日期 |
| 6 | Minecraft Wiki | 讨论页话题链接 |
| 7 | GEO 采样 | 填好的记录表发回 |
| 8 | 母语审核 | 审完文本发回 |
| 9 | GSC/GA4 导出 | 每两周发文件 + 导出日期 |

---

## 附：外链收录（Muse 已核规则，授权 GitHub 后由 Muse 提交）

品牌名用 **CircleGen**（站点/仓库品牌，pixelcircle.online 是域名）。四处均未收录我们；提交时首行披露作者身份。

1. **LiteDevelopers/awesome-minecraft**（规则明文欢迎建议，要求开源+免费，我们满足）→ Software → Tools 节尾追加：
   `- [CircleGen](https://pixelcircle.online) - Free Minecraft circle and shape generator with block-by-block blueprints for circles, ovals, spheres, domes and arcs in 11 languages. [(github.com/ywb-coder/Minecraft-Circle--Generator)](https://github.com/ywb-coder/Minecraft-Circle--Generator)`
2. **bs-community/awesome-minecraft**（contributing 要求标注平台）→ Web Applications，Blessing Skin 与 WorldEdit Golf 之间：
   `- [CircleGen](https://pixelcircle.online) - Free web-based Minecraft circle and shape generator with block-by-block blueprints in 11 languages. (Web)`
3. **minecraft.wiki LUMT 页**（User:Queizen/lumt，明文邀请编辑；建议注册账号编辑，摘要披露作者身份）→ 形状生成器簇末尾加一行：
   `* [https://pixelcircle.online CircleGen] - Free circle, oval, sphere, dome and arc generator with block-by-block blueprints in 11 languages`
   编辑摘要：`Add CircleGen (disclosure: I am its author) — free open-source shape generator, not previously listed`
4. **mc.hira.im 跳过**：个人站无投稿约定、已有同类条目、几乎无流量，投入产出最低。
