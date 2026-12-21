type MetadataOverride = { title: string; description?: string };

/**
 * Evidence-based SERP copy overrides. Query-level data is never treated as
 * page-level data; only these explicitly mapped pages are rewritten.
 */
const OVERRIDES: Record<string, MetadataOverride> = {
  // GSC 2026-09-20..12-19: "circle generator" 726 impr pos 9.79 0 clicks,
  // "minecraft circle generator" 138 impr pos 40.86. Exact phrase stays
  // first; "pixel" added for the pixel circle query family.
  "/": {
    title: "Minecraft Circle Generator — Free Pixel Blueprints",
    description:
      "Free Minecraft circle generator: pixel-perfect circles, ovals, spheres and domes, block by block. Export PNG or /setblock for Java and Bedrock, no sign-up.",
  },
  // Top query "generador de circulos minecraft" 1429 impr; /es/ is the
  // site's top page (90 clicks). Match query word order in the title.
  "/es/": {
    title: "Generador de Círculos Minecraft — Planos PNG Gratis",
    description:
      "Generador de círculos de Minecraft gratis: planos bloque a bloque de círculos, óvalos, esferas y cúpulas. Descarga PNG, sin registro, Java y Bedrock.",
  },
  // "cercle minecraft" 213 impr pos 5.35 CTR 0.47%; /fr/ pos 24.15.
  "/fr/": {
    title: "Générateur de Cercle Minecraft - Plan Bloc par Bloc",
    description:
      "Cercle Minecraft : générez un plan précis bloc par bloc, cercles, ovales, sphères et dômes. Exportez en PNG ou /setblock, gratuit, Java et Bedrock.",
  },
  // 1049 impr CTR 1.05% pos 7.03 — add Free/PNG benefit to the template.
  "/circle/15/": {
    title: "Minecraft 15x15 Circle Blueprint — 40 Blocks, Free PNG",
    description:
      "Exact 15x15 Minecraft circle blueprint: 40 outline blocks, row-by-row chart and materials. Free PNG download, works in Java and Bedrock.",
  },
  // 205 impr pos 6.57, 0 clicks — query word order + exact block count.
  "/es/circle/15/": {
    title: "Círculo Minecraft 15x15 — Plano de 40 bloques",
    description:
      "Plano exacto del círculo de Minecraft 15x15: 40 bloques de contorno, patrón fila por fila y materiales. Descarga PNG gratis, Java y Bedrock.",
  },
  "/circle/33/": {
    title: "Minecraft 33x33 Circle Blueprint: 112 Block Ring",
    description:
      "See the exact 33x33 Minecraft circle blueprint with 112 outline blocks, row-by-row placement and layer guidance. Export PNG, SVG or /setblock.",
  },
  // 967 impr CTR 0.93% pos 7.83.
  "/circle/21/": {
    title: "Minecraft 21x21 Circle Blueprint — 56 Blocks, Free PNG",
    description:
      "Exact 21x21 Minecraft circle blueprint: 56 outline blocks, row-by-row chart and materials. Free PNG download, works in Java and Bedrock.",
  },
  "/fr/circle/33/": {
    title: "Cercle Minecraft 33x33 : plan de 112 blocs",
    description:
      "Plan exact d'un cercle Minecraft 33x33 avec 112 blocs de contour, placement ligne par ligne et repères de construction. Export PNG et /setblock.",
  },
};

export function metadataOverride(
  locale: string,
  path: string
): MetadataOverride | null {
  const normalized = path === "/" ? "/" : `${path.replace(/\/+$/, "")}/`;
  const key = locale === "en" ? normalized : `/${locale}${normalized}`;
  return OVERRIDES[key] ?? null;
}
