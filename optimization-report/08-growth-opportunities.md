# 08 Growth Opportunities

审计日期：2026-12-09

## 1. 增长原则

当前阶段最值得做的是：

1. 修复事实和数据一致性。
2. 提升现有 442 个 URL 的质量和内链。
3. 优先法语、西语、俄语、葡语和英语尺寸长尾。
4. 用真实工具截图、蓝图和计算数据做可引用内容。
5. 不继续批量生成薄页面。

## 2. 最新数据优先级

2026-11-09 至 2026-12-06 的 GA4 / Search Console 联表显示：

| 机会 | 数据 | 行动 |
|---|---|---|
| `circle generator` | 570 impressions、0 clicks、平均排名 8.69 | 重写首页 title/description，验证 H1 与工具文案 |
| `cercle minecraft` | 57 impressions、0 clicks、平均排名 1.40 | 法语首页与法语尺寸页的 title/description 本地化重写 |
| `/fr/circle/33/` | 164 impressions、3 clicks、平均排名 2.44 | 法国尺寸长尾已有排名，优先补材料和建造内容 |
| `/ru/` | 360 impressions、13 clicks、平均排名 11.17 | 保持俄语首页，优化 CTR 和尺寸页 |
| `/circle/33/` 与 `/circle/41/` | 分别 233 和 116 impressions，平均排名 7.17 和 7.04 | 修复 title、FAQ 和材料数字，争取前 5 |
| `/pt/` | 113 impressions、1 click、平均排名 24.95 | 先做葡语首页内容和摘要，不急于扩文章 |

同时注意：

- Singapore 365 active users 没有 engaged sessions，Direct 仅 8.65% engaged。
- 不能把报表中的 569 active users 当作有效用户基线。
- 先做流量质量过滤，再评估渠道增长。

## 3. 内容机会

### A. 尺寸长尾

优势：

- 已有 319 个多语言尺寸页。
- 每页可提供精确块数、材料、逐行和相邻尺寸。

需要先修：

- Oval、Ellipsoid、Torus 维度标题。
- 本地化博客块数。
- 尺寸页 FAQ 可见性。

完成后优先内容：

- Circle 15/21/31/33/41/101。
- Sphere 15/21/31。
- Dome 15/21/31。
- Oval 21×9、31×15。
- “How many blocks”问题块。

### B. 形状中心页

当前中心页只有表格和一句话。建议每个 hub 增加：

1. 形状定义。
2. 与相邻形状的区别。
3. 如何选尺寸。
4. 每种尺寸的用途。
5. 常见错误。
6. 材料估算。
7. 对应指南。
8. 工具入口。

不要给所有形状复制同一正文。Circle、Sphere、Dome、Oval、Torus、Ellipsoid 的几何和建造风险不同。

### C. 西语内容

已有证据：

- 2026-10 GSC 中 `/es/` 是最大着陆页。
- `generador de circulos minecraft` 曾是最大查询。

优先主题：

- `cuántos bloques tiene un círculo de X`
- `cómo hacer una esfera`
- `cómo hacer una cúpula`
- `plano de círculo Minecraft`
- `medidas de círculos Minecraft`

要求：

- 西班牙语母语审核。
- 区分 plano、plantilla、patrón 等本地用词。
- 每个数字从 generator 读取。

### D. 法语内容

当前法语是最明确的 CTR 机会：

- `cercle minecraft` 57 impressions，平均排名 1.40，0 click。
- `/fr/circle/33/` 164 impressions，平均排名 2.44，3 clicks。

建议：

- 法语首页 title 明确包含 `générateur de cercle Minecraft` 或用户实际使用的 `cercle Minecraft`。
- 33×33 页面增加法语材料、逐层和建造说明。
- 先修标题与描述，不先扩写大量文章。

### E. 英语信息型内容

优先主题：

- How to make a perfect circle in Minecraft.
- Odd vs even diameter.
- Minecraft circle sizes.
- How to build a sphere layer by layer.
- How to build a dome without mods.
- Circle vs oval.
- Java vs Bedrock blueprint compatibility.

不建议先做“Best Minecraft circle generators”自榜单。没有独立评测和第三方证据时，这类页面容易变成自夸。

### F. 建筑场景内容

竞品 Plotz 和 Mcgic 已经覆盖更多建筑场景。可新增：

- Circular tower.
- Castle tower.
- Lighthouse base.
- Circular arena.
- Round base.
- Greenhouse dome.

每个场景必须有真实蓝图、尺寸选择、材料、步骤和工具链接，不能只写泛泛建议。

## 4. 工具功能机会

### P1: 修复永久链接

当前“永久链接”会让白名单外尺寸指向 404。修复后：

- 用户能安全分享任意工具状态。
- Analytics 能稳定归因。
- 程序化页面和工具状态不会冲突。

### P1: 完整 share state

应保存：

- shape
- diameter/width/height/depth
- style
- block
- torus tube
- thickness
- inner cutout
- start angle/span
- world coordinates
- layer and zoom

### P2: 建筑 preset

竞品可借鉴方向：

- Wizard tower。
- Lighthouse。
- Observatory。
- Snowman。
- Circular base。

只有确认需求且有正确数据和蓝图后再开发。

### P2: Schematic 导出

Godlike 和 Mcgic 公开宣称 schematic/WorldEdit 导出。它是排名站容易比较的硬功能。

建议：

- 先做需求验证和格式可行性评估。
- 不因为竞品有就立即开发。
- 若开发，必须保证 Java/Bedrock 兼容边界清楚。

## 5. 内链增长

当前最直接的免费增长杠杆：

```text
Home
├── /circle/
├── /sphere/
├── /dome/
├── /oval/
├── /torus/
└── /ellipsoid/
```

每个 hub：

```text
Hub -> all indexable size pages
Size -> hub
Size -> related sizes
Hub -> relevant guide
Guide -> hub + tool
Tool -> hub
```

不需要新外链，即可修复 66 个零入链页面。

## 6. 外部渠道

### Reddit

适合：

- r/Minecraft
- r/Minecraftbuilds
- r/DetailCraft

可行内容：

- 展示具体尺寸的蓝图。
- 解释如何从圆过渡到球或穹顶。
- 分享真实建造流程。

限制：

- 需要账号和社区规则审核。
- 不能批量广告。
- 不能伪装成普通用户刷链接。

### Pinterest

适合图片：

- 15/21/33/101 Circle Blueprint。
- Sphere Layer Chart。
- Dome Blueprint。
- Circular Base。
- Tower Footprint。

每张图应包含：

- 真实尺寸。
- 标题。
- 网站链接。
- 品牌标识。

需要 Pinterest 账号和发布权限。

### Minecraft 社区和论坛

可调查：

- Minecraft Forum。
- Planet Minecraft。
- 各语言社区。
- Discord 建筑社区。

需要人工注册、阅读版规和真实参与。

### 工具目录和榜单

现有运营资料已经列出 iTechGuides、TechYorker、UMA 等榜单。

要求：

- 只提交真实、当前产品事实。
- 不再写 3,100 页或 every-size 页面。
- 提交前先修复 README、listing kit 和 `llms.txt`。

## 7. 不被建议的增长方式

- 购买链接。
- PBN。
- 批量 Reddit 广告。
- AI 批量生成 11 语言同质文章。
- 为每个偶数尺寸生成 doorway page。
- 自写虚假“best”榜单并把自己排第一。
- 没有真实评论时添加 AggregateRating。

## 8. 90 天建议

### 第 1 到 2 周

- 修 P0 数据。
- 修 llms 死链。
- 修 FAQ 可见性。
- 连接 hub 内链。
- 更新测试。
- 清理 stale build lint。

### 第 3 到 4 周

- 重写 title 和 description。
- 补 OG。
- 复核 de/fr/pt/ru 内容。
- 用 GSC/Bing 请求重新抓取。

### 第 5 到 8 周

- 增加中心页正文。
- 增加西语和英语问答内容。
- 发布 Pinterest 图片和真实社区内容。
- 监测 GSC query/page。

### 第 9 到 12 周

- 比较修复前后的 CTR、索引和 AI 提及率。
- 再决定是否扩展新形状、preset 或 schematic。

## 9. 需要外部权限的事项

| 事项 | 所需权限 |
|---|---|
| 原始 GSC 导出 | Google Search Console 站点访问 |
| Bing/ChatGPT 索引数据 | Bing Webmaster Tools |
| GA4 深度细分和转化验证 | 已有一版导出；需要 GA4 查看权限、内部流量标记和事件定义 |
| CrUX 字段 CWV | CrUX、Search Console 或 PageSpeed 字段数据 |
| Google 关键词量 | Keyword Planner、Ahrefs、Semrush 或 DataForSEO |
| Reddit 推广 | Reddit 账号和社区版规 |
| Pinterest | Pinterest 商业账号 |
| 榜单提名 | 对应站点账号或联系渠道 |
| AI 引用监测 | ChatGPT、Gemini、Perplexity、Copilot 的可用登录或监测工具 |

## 10. 建议指标

不填虚假基准。修复后记录：

- 索引页数。
- Impressions。
- Clicks。
- CTR。
- 平均排名。
- Top landing pages。
- Generate shape。
- Export PNG/SVG/CSV/JSON。
- Copy setblock。
- Language change。
- AI referral sessions。
- 固定 prompt 的提及率和首选率。

所有指标必须带日期、来源、窗口和市场。
