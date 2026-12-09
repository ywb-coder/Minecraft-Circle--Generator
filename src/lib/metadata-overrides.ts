type MetadataOverride = { title: string; description?: string };

/**
 * Evidence-based SERP copy overrides. Query-level data is never treated as
 * page-level data; only these explicitly mapped pages are rewritten.
 */
const OVERRIDES: Record<string, MetadataOverride> = {
  "/": {
    title: "Minecraft Circle Generator - Block-by-Block Blueprints",
    description:
      "Generate exact Minecraft circle, oval, sphere and dome blueprints. Copy blocks, export PNG or SVG, or use /setblock. Free for Java and Bedrock.",
  },
  "/fr/": {
    title: "Générateur de Cercle Minecraft - Plan Bloc par Bloc",
    description:
      "Créez un plan de cercle Minecraft précis : blocs, cercles, ovales, sphères et dômes. Copiez les blocs ou exportez en PNG et /setblock.",
  },
  "/circle/33/": {
    title: "Minecraft 33x33 Circle Blueprint: 112 Block Ring",
    description:
      "See the exact 33x33 Minecraft circle blueprint with 112 outline blocks, row-by-row placement and layer guidance. Export PNG, SVG or /setblock.",
  },
  "/circle/21/": {
    title: "Minecraft 21x21 Circle Blueprint: 56 Block Ring",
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
