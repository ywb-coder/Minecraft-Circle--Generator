# 06 Competitor Analysis

审计日期：2026-12-09  
方法：公开页面实时抓取、页面 title/description/H1/H2、可见文本和 robots 检查  
限制：没有 Ahrefs、Semrush、DataForSEO 或 Similarweb 权限，因此不提供域名权重、自然流量、关键词数或外链数

## 1. 证据分层

本报告严格区分：

- Observed：在公开页面上直接看到的标题、描述、导航和功能宣称。
- Inferred：基于页面结构的判断。
- Unverified：竞品可能拥有，但本轮没有实际测试的功能。

“未在页面观察到”不等于“产品没有该能力”。

## 2. Donat Studios

URL：https://donatstudios.com/PixelCircleGenerator  
状态：200，响应约 259 KB  
页面标题：`Pixel Circle / Oval Generator (Minecraft) - Donat Studios`  
H1：`Pixel Circle / Oval Generator`

Observed：

- 核心定位直接，长期品牌和成熟域名是主要优势。
- 页面围绕 Circle/Oval 生成器。
- 页面文档和脚本量大，历史内容和评论资产可能存在。

Inferred：

- 这是一个强品牌词和工具词守门者。
- 竞争重点不是功能广度，而是历史权威、品牌记忆和 SERP 位置。

Unverified：

- 精确支持范围。
- 当前导出格式、最大尺寸和移动端体验。

## 3. Plotz

URL：https://www.plotz.co.uk/  
状态：200，响应约 9.8 KB  
标题：`Plotz Model Selection`  
H1：`Plotz Modeller For Minecraft`

公开页面中的主要入口：

- Minecraft Sphere Generator
- Minecraft Ellipsoid Generator
- Minecraft Torus Generator
- Minecraft Ellipse Generator
- Minecraft Observatory Generator
- Minecraft Wizard Tower Generator
- Minecraft Lighthouse Generator
- Minecraft Giant Snowman Generator
- Troubleshooting

Observed：

- 页面把多个 3D 形状和建筑 preset 作为一级入口。
- 覆盖 Observatory、Wizard Tower、Lighthouse、Snowman 等 CircleGen 尚未提供的建造场景。
- 首页 title 非常短且弱，没有直接包含 Minecraft circle generator。

Inferred：

- Plotz 的差异化是“建筑 preset 和 3D 造型”，不是现代 SEO 模板。
- CircleGen 可在“精确块数、逐层建造、多语言、现代移动体验”上形成对比。

Unverified：

- 各模型当前是否都能导出。
- 实际移动端性能。

## 4. Godlike.Host

URL：https://godlike.host/minecraft-circle-generator/  
状态：200，响应约 195 KB  
标题：`Minecraft Circle Generator`  
Description：免费 Circle Generator、symmetry tools、schematic export  
H1：`Minecraft Circle Generator`

Observed：

- 页面直接以核心工具词为 title 和 H1。
- 公开描述强调 symmetry tools 和 schematic export。
- robots 允许正常抓取并声明 sitemap。
- 页面是 WordPress 站点，内容结构可能包含多段 SEO 文案。

Inferred：

- 它的主要优势是 head term 着陆页、品牌/外链和 schematic 导出。
- CircleGen 的差异化是 11 语言、逐尺寸静态页、逐层建造和多种文本/图像导出。

Unverified：

- 页面宣称的工具功能是否都可用。
- 索引规模和关键词覆盖。

## 5. Mcgic

Circle 页面：https://www.mcgic.com/circle-generator/  
状态：200，响应约 43 KB  
Title：`Minecraft Circle Generator - 2D/3D Preview & Builder Mode | Mcgic`  
Description：2D/3D preview、Builder Mode、inner circle cutout、coordinates、PNG/SVG/JSON/Schematic 导出

页面 H2：

- Key Features
- How to Use
- Common Use Cases
- Pro Tips
- Frequently Asked Questions
- Build Tutorials

Observed：

- 这是现有竞品中页面结构与 CircleGen 最接近的一个。
- title 和 description 直接覆盖主要功能修饰词。
- 内容分层清楚，包含使用步骤、场景、技巧、FAQ 和教程。

Inferred：

- Mcgic 的优势在单一高意图页面的完整度和 schematic 导出。
- CircleGen 的优势应是多语言、精确尺寸矩阵、独立静态尺寸页和更丰富的形状/样式组合。
- 如果 CircleGen 只靠“更多页面”而事实错误，Mcgic 的单页会更强。

Unverified：

- 最大尺寸。
- 各导出是否真正可用。
- 页面性能和移动端体验。

## 6. CartoVoxel

URL：https://cartovoxel.com/minecraft-circle-generator  
状态：200，响应约 212 KB  
Title：`Minecraft Circle Generator - Circles & Ovals | CartoVoxel`  
Description：diameter、oval size、thick/thin/filled、block-by-block chart、row counts、PNG

Observed：

- 定位与 CircleGen 的圆形/椭圆、厚度、填充、逐行数量和 PNG 下载高度重叠。
- 页面 title 明确覆盖 circle 和 oval。
- 仓库自己的比较资料认为 CartoVoxel 是近期最接近的二维竞品。

Inferred：

- CircleGen 需要用 3D 形状、多语言和尺寸矩阵做差异，不应只比圆形/椭圆基础能力。

Unverified：

- 具体语言数、最大尺寸和其他导出能力。

## 7. 公开事实对比

| 维度 | CircleGen | Donat | Plotz | Godlike | Mcgic | CartoVoxel |
|---|---|---|---|---|---|---|
| 核心 head term | `Minecraft Circle Generator` | Circle/Oval | Model Selection | Circle Generator | 2D/3D Circle Generator | Circle & Ovals |
| 2D 圆形 | 已验证 | 公开页面明确 | 通过 ellipse model，未实测 | 公开宣称 | 公开宣称 | 公开宣称 |
| Sphere/Dome | 已验证 | 未验证 | Sphere 入口可见 | 公开宣称 | Sphere slices 公开宣称 | 另有 sphere page |
| 3D 预览 | 自研 Canvas，已验证 | 未验证 | 入口定位为 modeller | 未观察到 | 公开宣称 | 公开宣称 |
| 逐层 | 已验证 | 未验证 | 公开页面强调模型 | 公开宣称 | 公开宣称 | 公开宣称 |
| Builder mode | 已验证 | 未验证 | 未观察到 | 未观察到 | 公开宣称 | 未观察到 |
| PNG | 已验证 | 公开页面 | 未验证 | 公开宣称 | 公开宣称 | 公开宣称 |
| SVG | 已验证 | 公开页面 | 未验证 | 公开宣称 | 公开宣称 | 公开宣称 |
| CSV | 已验证 | 未观察到 | 未观察到 | 未观察到 | 未观察到 | 未观察到 |
| JSON | 已验证 | 未观察到 | 未观察到 | 未观察到 | 公开宣称 | 未观察到 |
| Schematic/WorldEdit | 未实现 | 未观察到 | 未观察到 | 公开宣称 | 公开宣称 | 未观察到 |
| 建筑 preset | 未实现 | 未观察到 | 多个入口可见 | 未观察到 | 有 build tutorials | 未观察到 |
| 11 语言 | 已验证 | 未观察到 | 未观察到 | 未观察到 | 未观察到 | 未验证 |
| 独立尺寸页 | 319 个多语言页 | 未观察到 | 未观察到 | 未观察到 | 未观察到 | 未观察到 |
| 博客体系 | 6 语言 | 未观察到 | Troubleshooting | 有 SEO 长页 | FAQ + tutorials | 未观察到 |

## 8. 值得借鉴的做法

### 来自 Plotz

- 用建筑场景命名入口：Wizard Tower、Lighthouse、Observatory。
- 把“造什么”放在和“几何形状”同等重要的位置。

### 来自 Mcgic

- 一个高意图页面要有 How to Use、Use Cases、Pro Tips、FAQ、Tutorials。
- 功能修饰词应直接进入 title 和 description。

### 来自 Godlike.Host

- head term 应与 title、H1、URL 和工具入口完全一致。
- schematic 导出是排名站容易理解和比较的明确能力。

### 来自 Donat

- 长期稳定 URL、简洁工具定位和持续维护本身就是权威信号。

### 来自 CartoVoxel

- 逐行数量、可选厚度、填充和 PNG 是用户能立即理解的价值。

## 9. CircleGen 可建立的差异化

1. 精确数据可信：每个尺寸的块数、逐行、材料和层数都来自统一引擎。
2. 多语言真实可用：11 种界面语言，优先把西班牙语、俄语和葡语做深。
3. 尺寸页覆盖：不是只有一张通用工具页，而是 319 个可索引多语言尺寸页。
4. 透明方法论：公开算法、来源和 GitHub。
5. 建造顺序：Builder mode 比单纯下载图更接近实际建造。

这些优势只有在事实准确、内链正确、翻译经过审核后才会成立。

## 10. 不应做的竞争行为

- 不自称“best”而没有独立评测证据。
- 不复制竞品截图、用户评论或商标资产。
- 不编造流量、域名权重、用户数或排名。
- 不把“页面数量多”继续当作主要卖点，因为当前数量已经从 3,000+ 收敛到 319 个尺寸页。

## 11. 外部数据缺口

需要以下权限才能做真正的量化竞品分析：

- Ahrefs 或 Semrush：referring domains、top pages、organic keywords。
- DataForSEO：SERP、关键词量、domain intersection。
- Similarweb：流量估算。
- Google Search Console：自己站点的真实 query/page 数据。
- Bing Webmaster：ChatGPT/Copilot 相关索引表现。

在缺少这些数据时，本报告只对公开页面结构和可见功能下结论。
