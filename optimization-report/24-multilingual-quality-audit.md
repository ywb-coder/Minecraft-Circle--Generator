# 24 Multilingual Quality Audit

日期：2026-12-09  
范围：de、fr、pt、ru dictionaries 和 24 个本地化博客页

## 1. 可证实的结论

- `src/lib/blog-content.ts` 明确注释 de/fr/pt/ru 博客内容为 machine-translated。
- 这 4 个语言各 6 个博客 slug，共 24 个页面。
- 第二阶段已修复 Sphere 15 和 Dome 15 的块数错误。
- 当前 `test:content` 检查通过，说明已知旧数字和 FAQ/Schema 可见性问题没有回归。

这不等于翻译已通过母语审校。

## 2. 术语表

| English | de | fr | pt | ru | 判断 |
|---|---|---|---|---|---|
| Circle | Kreis | Cercle | Círculo | Круг | 可理解 |
| Sphere | Kugel | Sphère | Esfera | Сфера | 可理解 |
| Dome | Kuppel | Dôme | Cúpula | Купол | 可理解 |
| Oval | Oval | Ovale | Oval | Овал | 可理解 |
| Torus | Torus | Tore | Toro | Тор | 可理解，仍需本地习惯确认 |
| Ellipsoid | Ellipsoid | Ellipsoïde | Elipsoide | Эллипсоид | 可理解 |
| Layer | Ebene | Couche | Camada | Слой | 可理解 |
| Tube thickness | Rohrdicke | Épaisseur du tube | Espessura do tubo | Толщина трубы | 可理解 |
| Depth | Tiefe | Profondeur | Profundidade | Глубина | 可理解 |

## 3. 已确认或高置信度问题

### DE-01

位置：

- `de.json` → `perSize.stepsByShape.dome[1]`
- `de.json` → `perSize.stepsByShape.ellipsoid[2]`

原文：

```text
Staple jede nächste Ebene ...
Staple Ebenen nach oben ...
```

问题：

- 与同组文案中的 `Baue`、`Lege` 不一致。
- 命令式形式不自然，需德语母语者确认并统一 du-form。

建议：

- 由母语审校者替换或确认，不在无审校情况下直接定稿。

### BLOG-01

位置：

- de/fr/pt/ru 共 24 篇博客。

问题：

- 代码明确标记 machine-translated。
- 句子节奏、术语习惯和本地搜索表达没有母语审校记录。

建议：

- 先审核 4 个语言各自的 circle guide、sphere guide、dome guide。
- 通过后再处理 sizes、oval、tower。

### RU-01

位置：

- 俄语尺寸页引用 `d`、`blocks` 等占位符后的语法。

问题：

- 数字和名词格变化需要母语者确认。
- 当前只能确认数值正确，不能确认所有数值插入后的自然度。

## 4. 中置信度问题

- French `Tore` 是数学几何词，但 Minecraft 社区是否更常用 `tore`、`anneau` 或 `donut` 需要 SERP/母语确认。
- German `Minecraft Kreisgenerator` 是否需要连字符或更常见复合词需要本地搜索习惯确认。
- Portuguese `planta` 用于 blueprint 可理解，但在 Minecraft 建造语境中的自然度未审核。
- Russian `плиты` 对应 slabs 可理解，但逐层建造说明仍需母语检查。

## 5. 已完成的工程保护

- 不同语言不再继承英文 shape override。
- 无本地博客的 tr/it/pl/id/zh 不再显示英文博客回退链接。
- 本地化 hub 使用各自 `stepsByShape`，不是英文段落复制。
- 所有 block count 继续来自统一生成器。

## 6. 人工复核清单

文件：

- `monitoring/i18n/translation-review.csv`

字段：

- locale。
- page group。
- string key。
- current text。
- issue type。
- confidence。
- suggested action。
- reviewer。
- status。

## 7. 结论

状态：

- 技术事实一致性：PASS。
- 本地化事实正确性：已知错误已修复。
- 专业语言审校：BLOCKED / NOT COMPLETED。

下一步必须由 de/fr/pt/ru 母语者审核，不能把机器翻译通过自动检查当作专业本地化完成。
