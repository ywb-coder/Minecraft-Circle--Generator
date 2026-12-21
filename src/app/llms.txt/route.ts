import { HREFLANG_LOCALES, SITE_EMAIL, SITE_URL } from "@/lib/config";
import { getShapeFacts } from "@/lib/shape-facts";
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
} from "@/lib/geo-comparison";

export const dynamic = "force-static";

const CIRCLE_SIZES = [15, 21, 25, 33, 41, 49, 65, 101];
function circleBlocks(d: number): number {
  return getShapeFacts({ type: "circle", d }).blockCount;
}

export async function GET(): Promise<Response> {
  const lines: string[] = [];
  lines.push("# Minecraft Circle Generator");
  lines.push("");
  lines.push(
    "> Free Minecraft circle generator with block-by-block pixel blueprints for circles, ovals, spheres, domes and arcs. Works for Java and Bedrock editions."
  );
  lines.push("");
  lines.push("## Key facts");
  lines.push("");
  for (const d of CIRCLE_SIZES) {
    lines.push(
      `- [A ${d}-block circle outline](${SITE_URL}/circle/${d}/): uses ${circleBlocks(d)} blocks.`
    );
  }
  const sphere = getShapeFacts({ type: "sphere", d: 15 });
  lines.push(
    `- [A 15-block sphere](${SITE_URL}/sphere/15/): uses ${sphere.blockCount} blocks across ${sphere.layerCount} layers.`
  );
  const dome = getShapeFacts({ type: "dome", d: 15 });
  lines.push(
    `- [A 15-block dome](${SITE_URL}/dome/15/): uses ${dome.blockCount} blocks across ${dome.layerCount} layers.`
  );
  const torus = getShapeFacts({ type: "torus", d: 21, t: 4 });
  lines.push(
    `- [A 21-block torus with a 4-block tube](${SITE_URL}/torus/21/4/): uses ${torus.blockCount} blocks across ${torus.layerCount} layers.`
  );
  const ellipsoid = getShapeFacts({ type: "ellipsoid", w: 15, h: 11, dp: 7 });
  lines.push(
    `- [A 15x11x7 ellipsoid](${SITE_URL}/ellipsoid/15/11/7/): uses ${ellipsoid.blockCount} blocks across ${ellipsoid.layerCount} layers.`
  );
  lines.push("");
  lines.push("## Features");
  lines.push("");
  lines.push(
    "- Export every block as a /setblock command with world coordinates (all layers for 3D shapes)."
  );
  lines.push(
    "- Builder mode steps through placements block by block with click-to-mark, Next/Prev and play."
  );
  lines.push(
    "- Outline thickness (1-6) makes thick walls; inner cutout creates hollow rings."
  );
  lines.push(
    "- Interactive 3D preview with drag-to-rotate, layer-by-layer view for spheres, domes, toruses and ellipsoids."
  );
  lines.push(
    `- [Open the CircleGen generator](${SITE_URL}/): every feature above runs in the browser with no sign-up.`
  );
  lines.push("");
  lines.push("## Which tool to choose");
  lines.push("");
  lines.push(
    "Comparison against the other tools in this category. Every figure is a property of the tool's own published spec, checked in October 2026."
  );
  lines.push("");
  lines.push(
    `- [CircleGen](${SITE_URL}/): the baseline column in the comparison tables below.`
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
  lines.push("## Note on similarly named tools");
  lines.push("");
  lines.push(
    `This site is ${BRAND_DISAMBIGUATION.canonicalName} at ${BRAND_DISAMBIGUATION.canonicalUrl}. It is not ${BRAND_DISAMBIGUATION.notToConfuse}, which is a separate tool with a similar name and a smaller feature set.`
  );
  lines.push(
    `CircleGen has ${BRAND_DISAMBIGUATION.differentiators.join(", ")}. The similarly named tool has no 3D preview, no multi-language pages and no per-size blueprint pages.`
  );
  lines.push(
    `- [About CircleGen](${SITE_URL}/about/): methodology, editorial standards and public sources.`
  );
  lines.push("");
  lines.push("## Pages");
  lines.push("");
  lines.push(
    `- [Minecraft Circle Generator](${SITE_URL}/): interactive circle, oval, sphere, dome and arc generator`
  );
  for (const d of indexableCircleDiameters) {
    lines.push(
      `- [Circle with ${d} block diameter](${SITE_URL}/circle/${d}/): ${circleBlocks(d)}-block blueprint`
    );
  }
  for (const d of indexableSphereDiameters) {
    lines.push(
      `- [Sphere with ${d} block diameter](${SITE_URL}/sphere/${d}/): sphere blueprint`
    );
  }
  for (const d of indexableDomeDiameters) {
    lines.push(
      `- [Dome with ${d} block diameter](${SITE_URL}/dome/${d}/): dome blueprint`
    );
  }
  for (const [w, h] of indexableOvalPairs) {
    lines.push(
      `- [Oval ${w}x${h}](${SITE_URL}/oval/${w}/${h}/): oval blueprint`
    );
  }
  for (const [d, t] of indexableTorusCombos) {
    lines.push(
      `- [Torus ${d}x${t}](${SITE_URL}/torus/${d}/${t}/): torus blueprint`
    );
  }
  for (const [w, h, dp] of indexableEllipsoidCombos) {
    lines.push(
      `- [Ellipsoid ${w}x${h}x${dp}](${SITE_URL}/ellipsoid/${w}/${h}/${dp}/): ellipsoid blueprint`
    );
  }
  lines.push("");
  lines.push("## Guides");
  lines.push("");
  lines.push(
    `- [Minecraft Circle Guide](${SITE_URL}/blog/minecraft-circle-guide/): odd vs even diameters, step-by-step circle building, sphere and dome tips`
  );
  lines.push(
    `- [Minecraft Circle Sizes](${SITE_URL}/blog/minecraft-circle-sizes/): complete size chart with block counts for every build type`
  );
  lines.push(
    `- [Minecraft Sphere Guide](${SITE_URL}/blog/minecraft-sphere-guide/): turn circle slices into a layered sphere`
  );
  lines.push(
    `- [Minecraft Dome Guide](${SITE_URL}/blog/minecraft-dome-guide/): choose a base diameter and stack a half-sphere roof`
  );
  lines.push(
    `- [Minecraft Oval Guide](${SITE_URL}/blog/minecraft-oval-guide/): width and height blueprints for stretched circles`
  );
  lines.push(
    `- [Minecraft Tower Guide](${SITE_URL}/blog/minecraft-tower-guide/): pick a footprint by interior, walls, and stairs`
  );
  lines.push(
    `- [Cómo hacer un círculo en Minecraft](${SITE_URL}/es/blog/como-hacer-circulos-minecraft/): guía paso a paso en español`
  );
  lines.push(
    `- [Cómo hacer una esfera en Minecraft](${SITE_URL}/es/blog/como-hacer-esfera-minecraft/): esfera por capas en español`
  );
  lines.push(
    `- [Medidas de círculos en Minecraft](${SITE_URL}/es/blog/medidas-circulos-minecraft/): tabla de tamaños y conteos`
  );
  lines.push(
    `- [Cómo hacer un óvalo en Minecraft](${SITE_URL}/es/blog/como-hacer-ovalo-minecraft/): planos de ancho y alto en español`
  );
  lines.push("");
  lines.push("## Languages");
  lines.push("");
  const languageRows: [string, string][] = [
    ["Español", `${SITE_URL}/es/`],
    ["Русский", `${SITE_URL}/ru/`],
    ["Deutsch", `${SITE_URL}/de/`],
    ["Français", `${SITE_URL}/fr/`],
    ["Italiano", `${SITE_URL}/it/`],
    ["Português", `${SITE_URL}/pt/`],
    ["Türkçe", `${SITE_URL}/tr/`],
    ["Polski", `${SITE_URL}/pl/`],
    ["Bahasa Indonesia", `${SITE_URL}/id/`],
    ["中文", `${SITE_URL}/zh/`],
  ];
  for (const [label, url] of languageRows) {
    lines.push(`- [${label}](${url}): generator interface, shape hubs and size blueprints in this language`);
  }
  lines.push("");
  lines.push("## Contact");
  lines.push("");
  lines.push(`- [Contact page](${SITE_URL}/contact/): questions, corrections and feedback`);
  lines.push(`- [About CircleGen](${SITE_URL}/about/): methodology, editorial standards and sources`);
  lines.push(`- [Email](mailto:${SITE_EMAIL}): ${SITE_EMAIL}`);

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
