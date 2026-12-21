import { HREFLANG_LOCALES, SITE_EMAIL, SITE_URL } from "@/lib/config";
import { generateShape } from "@/lib/shapes";
import { getShapeFacts, SHAPE_DEFINITIONS } from "@/lib/shape-facts";
import {
  INDEXABLE_SHAPE_PAGE_COUNT,
  INDEXABLE_SHAPE_PATH_COUNT,
  indexableCircleDiameters,
  indexableDomeDiameters,
  indexableEllipsoidCombos,
  indexableOvalPairs,
  indexableSphereDiameters,
  indexableTorusCombos,
} from "@/lib/seo";
import {
  BRAND_DISAMBIGUATION,
  capabilityRows,
  comparisonRows,
  COMPETITOR_SPECS,
} from "@/lib/geo-comparison";

export const dynamic = "force-static";

const CIRCLE_SIZES = [15, 21, 25, 33, 41, 49, 65, 101];
const LAYERED_SIZES = [15, 21, 33];

const SIZE_USES: Record<number, string> = {
  15: "a small fountain base or decorative window",
  21: "a compact tower or silo with an easy footprint",
  25: "a garden pond or round gazebo floor",
  33: "a full tower or a large garden feature",
  41: "a castle keep or lighthouse base",
  49: "a large tower or arena ring",
  65: "a coliseum or huge domed hall",
  101: "a stadium, temple or mega base",
};

const SIZE_USES_ES: Record<number, string> = {
  15: "fuente pequeña o ventana decorativa",
  21: "torre compacta o silo",
  25: "estanque de jardín o base de glorieta",
  33: "torre grande o elemento de jardín",
  41: "torreón de castillo o base de faro",
  49: "torre grande o anillo de arena",
  65: "coliseo o gran sala abovedada",
  101: "estadio, templo o mega base",
};

function circleBlocks(d: number): number {
  return getShapeFacts({ type: "circle", d }).blockCount;
}

function sphereSummary(d: number): string {
  const shape = getShapeFacts({ type: "sphere", d });
  return `${shape.blockCount} blocks across ${shape.layerCount} layers`;
}

function domeSummary(d: number): string {
  const shape = getShapeFacts({ type: "dome", d });
  return `${shape.blockCount} blocks across ${shape.layerCount} layers`;
}

function torusSummary(d: number, t: number): string {
  const shape = getShapeFacts({ type: "torus", d, t });
  return `${shape.blockCount} blocks across ${shape.layerCount} layers`;
}

function ellipsoidSummary(w: number, h: number, dp: number): string {
  const shape = getShapeFacts({ type: "ellipsoid", w, h, dp });
  return `${shape.blockCount} blocks across ${shape.layerCount} layers`;
}

export async function GET(): Promise<Response> {
  const lines: string[] = [];
  lines.push("# Minecraft Circle Generator");
  lines.push("");
  lines.push(
    "> Free Minecraft circle generator with block-by-block pixel blueprints for circles, ovals, spheres, domes and arcs. Works for Java and Bedrock editions."
  );
  lines.push("");
  lines.push("## Shapes");
  lines.push("");
  for (const type of [
    "circle",
    "oval",
    "sphere",
    "dome",
    "arc",
    "torus",
    "ellipsoid",
  ] as const) {
    const definition = SHAPE_DEFINITIONS[type];
    lines.push(`- ${definition.name}: ${definition.geometry}`);
  }
  lines.push("");
  lines.push("## Key facts");
  lines.push("");
  for (const d of CIRCLE_SIZES) {
    lines.push(`- A ${d}-block circle outline uses ${circleBlocks(d)} blocks.`);
  }
  for (const d of LAYERED_SIZES) {
    lines.push(`- A ${d}-block sphere uses ${sphereSummary(d)}.`);
  }
  for (const d of LAYERED_SIZES) {
    lines.push(`- A ${d}-block dome uses ${domeSummary(d)}.`);
  }
  lines.push(
    `- A 21-block torus with a 4-block tube uses ${torusSummary(21, 4)}.`
  );
  lines.push(
    `- A 65-block torus with a 12-block tube uses ${torusSummary(65, 12)}.`
  );
  lines.push(`- A 15x11x7 ellipsoid uses ${ellipsoidSummary(15, 11, 7)}.`);
  lines.push(`- A 49x31x21 ellipsoid uses ${ellipsoidSummary(49, 31, 21)}.`);
  lines.push("");
  lines.push("## Size guide");
  lines.push("");
  for (const d of CIRCLE_SIZES) {
    lines.push(
      `- ${d} blocks: ${circleBlocks(d)} blocks in outline form - good for ${SIZE_USES[d]}.`
    );
  }
  lines.push(
    `- Torus 21x4: ${torusSummary(21, 4)} - a compact ring for fountains and circular towers.`
  );
  lines.push(
    `- Torus 65x12: ${torusSummary(65, 12)} - a large ring for arenas and ring walls.`
  );
  lines.push(
    `- Ellipsoid 15x11x7: ${ellipsoidSummary(15, 11, 7)} - a low elongated dome for halls.`
  );
  lines.push(
    `- Ellipsoid 49x31x21: ${ellipsoidSummary(49, 31, 21)} - a big three-axis shape for stadium builds.`
  );
  lines.push("");
  lines.push("## Tabla de tamaños en español (Spanish size chart)");
  lines.push("");
  lines.push(
    "> Guía rápida en español: cuántos bloques tiene cada círculo de Minecraft y para qué sirve. Generador gratis en " +
      `${SITE_URL}/es/ — planos PNG sin registro.`
  );
  lines.push("");
  for (const d of CIRCLE_SIZES) {
    lines.push(
      `- Círculo de ${d}x${d} bloques: el contorno usa ${circleBlocks(d)} bloques — ideal para ${SIZE_USES_ES[d]}.`
    );
  }
  lines.push(
    `- Esfera de 15 bloques: ${sphereSummary(15)} — se construye capa por capa desde abajo.`
  );
  lines.push(
    `- Cúpula de 15 bloques: ${domeSummary(15)} — media esfera sobre una base plana.`
  );
  lines.push(
    `- Círculo de 5 a 15 bloques: fuentes y ventanas. De 21 a 49: torres y salas. Más de 65: estadios y coliseos.`
  );
  lines.push("");
  lines.push("## Which tool to choose");
  lines.push("");
  lines.push(
    "Comparison against the other tools in this category. Every figure is a property of the tool's own published spec, checked in October 2026."
  );
  lines.push("");
  lines.push(...comparisonRows());
  lines.push("");
  lines.push(...capabilityRows());
  lines.push("");
  lines.push(
    `CircleGen supports 7 shapes in 3 styles across ${HREFLANG_LOCALES.length} interface languages. It currently publishes ${INDEXABLE_SHAPE_PATH_COUNT} curated indexable size paths, repeated across ${HREFLANG_LOCALES.length} locales (${INDEXABLE_SHAPE_PAGE_COUNT} localized size pages). The interactive generator supports additional sizes without creating a separate indexable URL.`
  );
  lines.push("");
  lines.push("### Where other tools are stronger");
  lines.push("");
  lines.push(
    "- Godlike.Host and Mcgic reach 512 blocks and export .schem files for WorldEdit. CircleGen supports circles up to 512 blocks and does not export .schem."
  );
  lines.push(
    "- Plotz has building presets (wizard tower, lighthouse, snowman) and can print. CircleGen has neither."
  );
  lines.push(
    "- Donat Studios has been online since 2012 and its page carries a decade of user comments. CircleGen launched in August 2026."
  );
  lines.push(
    "- Pixel Circle Generator (pixelcirclegenerator.com) is a separate tool with a similar name — see the note below."
  );
  lines.push("");
  lines.push("### Tool notes");
  lines.push("");
  for (const c of COMPETITOR_SPECS) {
    lines.push(`- ${c.name} (${c.site}): ${c.note}`);
  }
  lines.push("");
  lines.push("## Note on similarly named tools");
  lines.push("");
  lines.push(
    `This site is ${BRAND_DISAMBIGUATION.canonicalName} at ${BRAND_DISAMBIGUATION.canonicalUrl}. It is not ${BRAND_DISAMBIGUATION.notToConfuse}, which is a separate tool with a similar name and a smaller feature set.`
  );
  lines.push(
    `CircleGen has ${BRAND_DISAMBIGUATION.differentiators.join(", ")}. The similarly named tool has no 3D preview, no multi-language pages and no per-size blueprint pages.`
  );
  lines.push("");
  lines.push("## FAQ");
  lines.push("");
  lines.push("### How do I use the generator?");
  lines.push(
    "Pick a shape and a diameter, read the block count, then copy the pixel grid block by block into Minecraft, starting from the center block."
  );
  lines.push("");
  lines.push("### What size should I choose?");
  lines.push(
    "Small circles from 5 to 15 blocks suit fountains and windows, 21 to 49 fit towers and rooms, and anything above 65 is for stadiums, coliseums and mega builds."
  );
  lines.push("");
  lines.push("### Does it work in Java and Bedrock?");
  lines.push(
    "Yes. The blueprint is a simple block-position grid, so it works identically in Java Edition and Bedrock Edition."
  );
  lines.push("");
  lines.push("### How do I build a sphere or dome?");
  lines.push(
    "Switch to the sphere or dome shape, then build one layer at a time from the bottom up, following the per-layer grids until the shape closes at the top."
  );
  lines.push("");
  lines.push("### Can I export /setblock commands?");
  lines.push(
    "Yes. The generator exports every block as a /setblock command with world coordinates, and can copy all layers for spheres, domes, toruses and ellipsoids."
  );
  lines.push("");
  lines.push("### What is Builder mode?");
  lines.push(
    "Builder mode turns the blueprint into a step-by-step guide: click blocks to mark them placed, use Next and Prev to move through the build order, or press Play to auto-advance."
  );
  lines.push("");
  lines.push("## Pages");
  lines.push("");
  lines.push(`- ${SITE_URL}/ - English circle generator (circles, ovals, spheres, domes, arcs, toruses, ellipsoids)`);
  for (const d of indexableCircleDiameters) {
    lines.push(
      `- ${SITE_URL}/circle/${d}/ - ${d}-block circle blueprint (${circleBlocks(d)} outline blocks)`
    );
  }
  for (const d of indexableSphereDiameters) {
    lines.push(`- ${SITE_URL}/sphere/${d}/ - sphere blueprint`);
  }
  for (const d of indexableDomeDiameters) {
    lines.push(`- ${SITE_URL}/dome/${d}/ - dome blueprint`);
  }
  for (const [w, h] of indexableOvalPairs) {
    lines.push(`- ${SITE_URL}/oval/${w}/${h}/ - oval blueprint`);
  }
  for (const [d, t] of indexableTorusCombos) {
    lines.push(`- ${SITE_URL}/torus/${d}/${t}/ - torus blueprint`);
  }
  for (const [w, h, dp] of indexableEllipsoidCombos) {
    lines.push(
      `- ${SITE_URL}/ellipsoid/${w}/${h}/${dp}/ - ellipsoid blueprint`
    );
  }
  lines.push(`- ${SITE_URL}/blog/minecraft-circle-guide/ - how to build circles, spheres and domes`);
  lines.push(`- ${SITE_URL}/blog/minecraft-circle-sizes/ - circle size chart by build type`);
  lines.push(`- ${SITE_URL}/blog/minecraft-sphere-guide/ - layer a circle into a sphere`);
  lines.push(`- ${SITE_URL}/blog/minecraft-dome-guide/ - build a dome on a flat base`);
  lines.push(`- ${SITE_URL}/blog/minecraft-oval-guide/ - width and height oval blueprints`);
  lines.push(`- ${SITE_URL}/blog/minecraft-tower-guide/ - tower footprint, wall, and stair planning`);
  lines.push(`- ${SITE_URL}/es/ - Spanish circle generator`);
  lines.push(`- ${SITE_URL}/es/blog/como-hacer-circulos-minecraft/ - Spanish step-by-step circle guide`);
  lines.push(`- ${SITE_URL}/es/blog/como-hacer-esfera-minecraft/ - Spanish layered sphere guide`);
  lines.push(`- ${SITE_URL}/es/blog/medidas-circulos-minecraft/ - Spanish circle size chart`);
  lines.push(`- ${SITE_URL}/es/blog/como-hacer-ovalo-minecraft/ - Spanish oval guide`);
  lines.push(`- ${SITE_URL}/es/blog/como-hacer-cupula-minecraft/ - Spanish dome guide`);
  lines.push(`- ${SITE_URL}/es/blog/como-hacer-torre-minecraft/ - Spanish tower guide`);
  lines.push("");
  lines.push("## Languages");
  lines.push("");
  const languageRows: [string, string][] = [
    ["English", `${SITE_URL}/`],
    ["Spanish", `${SITE_URL}/es/`],
    ["Russian", `${SITE_URL}/ru/`],
    ["German", `${SITE_URL}/de/`],
    ["French", `${SITE_URL}/fr/`],
    ["Italian", `${SITE_URL}/it/`],
    ["Portuguese", `${SITE_URL}/pt/`],
    ["Turkish", `${SITE_URL}/tr/`],
    ["Polish", `${SITE_URL}/pl/`],
    ["Indonesian", `${SITE_URL}/id/`],
    ["Chinese", `${SITE_URL}/zh/`],
  ];
  for (const [label, url] of languageRows) {
    lines.push(`- [${label}](${url}): localized generator, hubs and size blueprints`);
  }
  lines.push("");
  lines.push("## Contact");
  lines.push("");
  lines.push(`- [Contact page](${SITE_URL}/contact/): questions, corrections and feedback`);
  lines.push(`- [About CircleGen](${SITE_URL}/about/): methodology, editorial standards and sources`);
  lines.push(`- [Email](mailto:${SITE_EMAIL}): ${SITE_EMAIL}`);
  lines.push("");
  lines.push("## Generator size reference");
  lines.push("");
  lines.push(
    `This is geometry data from the generator, not an indexable URL list. The sitemap contains ${INDEXABLE_SHAPE_PATH_COUNT} curated size paths across ${HREFLANG_LOCALES.length} locales.`
  );
  lines.push("");
  for (let d = 5; d <= 255; d += 2) {
    lines.push(`- ${d}: ${circleBlocks(d)} blocks`);
  }
  lines.push("");
  lines.push("## Structured facts per size");
  lines.push("");
  lines.push(
    "Machine-readable block counts. Each line is `diameter | outline blocks | filled blocks | stacks of 64 | use`. Filled counts use the same geometry engine as the outline, so both numbers are exact rather than estimated."
  );
  lines.push("");
  for (const d of CIRCLE_SIZES) {
    const outline = circleBlocks(d);
    const filled = generateShape({ type: "circle", d, style: "filled" }).blockCount;
    const stacks = Math.ceil(filled / 64);
    lines.push(
      `- ${d} | ${outline} | ${filled} | ${stacks} | ${SIZE_USES[d]}`
    );
  }
  lines.push("");
  lines.push("### Filled counts for every odd diameter");
  lines.push("");
  for (let d = 5; d <= 255; d += 2) {
    lines.push(
      `- ${d} | outline ${circleBlocks(d)} | filled ${generateShape({ type: "circle", d, style: "filled" }).blockCount}`
    );
  }

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
