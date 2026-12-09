# 26 Phase 4 Roadmap

日期：2026-12-09

## 1. 阶段状态

已完成：

- CSV SEO monitoring system。
- 日期化周报输出。
- 每周 Codex automation。
- 29 条四平台 GEO 固定 Prompt。
- GEO 人工结果模板和汇总脚本。
- 66 hub 内容增强。
- de/fr/pt/ru 多语言问题清单。
- 六个增长方向的公开 SERP 探针。
- 产品营销上下文 v1。

BLOCKED：

- GSC / GA4 / Bing API。
- CrUX。
- ChatGPT / Gemini / Perplexity / Copilot 自动采样。
- 付费 SEO 数据源。

## 2. 未来 4 周

### Week 1

- 导入完整的 GSC daily rows。
- 运行观察组基线和完整周对比。
- 由母语者审核 de/fr/pt/ru 的 Circle/Sphere/Dome 指南。
- 人工完成四平台 29 prompts × 3 repeats 的第一轮采样。

### Week 2

- 修复本地化问题。
- 观察 hub 内容增强后的索引/展示。
- 对 Circle/Sphere/Dome hub 增加只在该形状有帮助的内容，不复制新章节到全部页面。

### Week 3

- 评估印刷/PDF 或材料清单导出的用户需求。
- 分析 `copy_link`、分享 URL 重开和尺寸交互。
- 根据 GSC query/page 联合数据调整 title 实验。

### Week 4

- 对比四周完整数据。
- 检查 GEO mention/citation 是否有稳定变化。
- 决定是否测试 `.schem`、embed 或其他高成本功能。

## 3. 优先级

| Priority | Action | Evidence gate |
|---|---|---|
| P0 | 获取完整 GSC/GA4/Bing 数据 | 账号或导出 |
| P0 | 母语审核 24 篇本地化博客 | 人工审校 |
| P0 | 完成 GEO 四平台 3× 重复采样 | 人工/授权 |
| P1 | 观察 hub 内容增强 | 2–4 周 GSC |
| P1 | Layer permalink 和材料导出实验 | 使用事件 |
| P1 | Circle/Sphere/Dome hub 深度增强 | query/page 需求 |
| P2 | Print/PDF、embed | 真实使用证据 |
| P2 | `.schem` / WorldEdit | 竞品差距和用户需求 |

## 4. 成功指标

不是单一流量增长。

跟踪：

- 观察页 organic clicks / impressions / CTR。
- query/page 位置变化。
- 品牌与非品牌分布。
- Organic engaged sessions。
- Copy/export 使用事件。
- GEO mention rate。
- GEO citation rate。
- GEO recommendation rate。
- AI 回答事实错误数。

所有 rate 必须带样本数和日期。

## 5. 验收门禁

- 没有完整前后窗口，不做 SEO 因果结论。
- 没有 3 次重复，不做 AI 平台排名结论。
- 没有搜索量数据，不写预估流量。
- 不改核心几何算法。
- 不新增 URL，除非现有页面无法承接需求。
- 内容更新只在实际有增量事实或用户价值时发生。
