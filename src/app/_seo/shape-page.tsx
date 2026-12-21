import type { Metadata } from "next";
import Link from "@/components/StaticLink";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { getDictionary, type Dictionary } from "@/lib/i18n/dictionaries";
import { defaultLocale, type Locale } from "@/lib/i18n/locales";
import { interpolate, minutesLabel, stacksLabel } from "@/lib/i18n/format";
import { SITE_URL, HREFLANG_MAP } from "@/lib/config";
import { pageSocialMetadata } from "@/lib/metadata";
import { metadataOverride } from "@/lib/metadata-overrides";
import {
  SCHEMA_IDS,
} from "@/lib/schema-entities";
import {
  blogPath,
  guideLabel,
  hasBlog,
  type BlogSlug,
} from "@/lib/blog-content";
import { generateShape } from "@/lib/shapes";
import { getShapeFacts, type ShapeFactInput } from "@/lib/shape-facts";
import { getShapeNote } from "@/lib/shape-notes";
import {
  hreflangMap,
  indexableCircleDiameters,
  indexableDomeDiameters,
  indexableEllipsoidCombos,
  indexableOvalPairs,
  indexableSphereDiameters,
  indexableTorusCombos,
  isEllipsoidCombo,
  isIndexableShapePath,
  isOvalPair,
  isTorusCombo,
  localizePath,
  nearestIndexableDiameter,
  parsePositiveInt,
} from "@/lib/seo";
import SeoShell from "./shell";
import { BlueprintGrid, LayerGrid } from "./blueprint";
import SizeGuide from "./sizeguide";
import SeoJsonLd from "./jsonld";
import { getImageSize } from "@/lib/image-size";

export type RouteShape =
  | "circle"
  | "sphere"
  | "dome"
  | "oval"
  | "torus"
  | "ellipsoid";

export type ShapePageInput = {
  type: RouteShape;
  locale: Locale;
  d?: string;
  w?: string;
  h?: string;
  t?: string;
  dp?: string;
};

const RANGES: Record<
  "circle" | "sphere" | "dome" | "torus" | "ellipsoid",
  { min: number; max: number }
> = {
  circle: { min: 5, max: 256 },
  sphere: { min: 5, max: 128 },
  dome: { min: 5, max: 128 },
  torus: { min: 15, max: 512 },
  ellipsoid: { min: 5, max: 256 },
};

const SHAPE_KEYS: Record<RouteShape, keyof Dictionary["tool"]> = {
  circle: "circle",
  sphere: "sphere",
  dome: "dome",
  oval: "oval",
  torus: "torus",
  ellipsoid: "ellipsoid",
};

type ResolvedParams =
  | {
      type: "circle" | "sphere" | "dome" | "oval";
      d: number;
      w: number;
      h: number;
      path: string;
    }
  | {
      type: "torus";
      d: number;
      w: number;
      h: number;
      t: number;
      path: string;
    }
  | {
      type: "ellipsoid";
      d: number;
      w: number;
      h: number;
      dp: number;
      path: string;
    };

function factsInputFor(resolved: ResolvedParams): ShapeFactInput {
  if (resolved.type === "oval") {
    return { type: "oval", w: resolved.w, h: resolved.h };
  }
  if (resolved.type === "torus") {
    return { type: "torus", d: resolved.d, t: resolved.t };
  }
  if (resolved.type === "ellipsoid") {
    return {
      type: "ellipsoid",
      w: resolved.w,
      h: resolved.h,
      dp: resolved.dp,
    };
  }
  return { type: resolved.type, d: resolved.d };
}

function resolveParams(input: ShapePageInput): ResolvedParams | null {
  if (input.type === "oval") {
    const w = parsePositiveInt(input.w);
    const h = parsePositiveInt(input.h);
    if (w === null || h === null || !isOvalPair(w, h)) return null;
    return { type: input.type, d: w, w, h, path: `/oval/${w}/${h}` };
  }
  if (input.type === "torus") {
    const d = parsePositiveInt(input.d);
    const t = parsePositiveInt(input.t);
    const range = RANGES.torus;
    if (d === null || t === null || !isTorusCombo(d, t)) return null;
    if (d < range.min || d > range.max) return null;
    return { type: input.type, d, w: d, h: d, t, path: `/torus/${d}/${t}` };
  }
  if (input.type === "ellipsoid") {
    const w = parsePositiveInt(input.w);
    const h = parsePositiveInt(input.h);
    const dp = parsePositiveInt(input.dp);
    const range = RANGES.ellipsoid;
    if (
      w === null ||
      h === null ||
      dp === null ||
      !isEllipsoidCombo(w, h, dp)
    )
      return null;
    if (w < range.min || w > range.max) return null;
    return {
      type: input.type,
      d: w,
      w,
      h,
      dp,
      path: `/ellipsoid/${w}/${h}/${dp}`,
    };
  }
  const range = RANGES[input.type];
  const d = parsePositiveInt(input.d);
  if (d === null || d < range.min || d > range.max) return null;
  return { type: input.type, d, w: d, h: d, path: `/${input.type}/${d}` };
}

export async function shapePageMetadata(
  input: ShapePageInput
): Promise<Metadata> {
  const resolved = resolveParams(input);
  if (!resolved) return {};
  const dict = await getDictionary(input.locale);
  const shape = dict.tool[SHAPE_KEYS[input.type]];
  const facts = getShapeFacts(factsInputFor(resolved));
  const dimensions = facts.dimensions.text;
  const blocks = facts.blockCount;
  const title = interpolate(dict.perSize.title, {
    shape,
    dimensions,
    d: dimensions,
    blocks,
  });
  const description = interpolate(dict.perSize.desc, {
    shape,
    dimensions,
    d: dimensions,
    blocks,
  });
  const override = metadataOverride(input.locale, resolved.path);
  const metaTitle = override?.title ?? title;
  const metaDescription = override?.description ?? description;
  const canonicalUrl = `${SITE_URL}${localizePath(resolved.path, input.locale)}`;
  const shapeImg = `${SITE_URL}/shape-pngs/${resolved.path
    .slice(1)
    .replace(/\//g, "-")}.png`;
  const social = pageSocialMetadata({
    title: metaTitle,
    description: metaDescription,
    path: localizePath(resolved.path, input.locale),
    locale: input.locale,
    image: shapeImg,
  });
  return {
    // Absolute so the 12-char " | CircleGen" template suffix cannot push the
    // longer dimension titles (ellipsoid 15x11x7, sphere 101) past 60 chars.
    title: { absolute: metaTitle },
    description: metaDescription,
    ...social,
    ...(isIndexableShapePath(resolved.path)
      ? {
          alternates: {
            canonical: canonicalUrl,
            languages: hreflangMap(resolved.path),
          },
        }
      : {
          alternates: {
            canonical: canonicalUrl,
          },
          robots: { index: false, follow: true },
        }),
  };
}

function nearestUse(dict: Dictionary, d: number): string {
  const entries = dict.sizeGuide.entries;
  const exact = entries.find((entry) => entry.size === String(d));
  if (exact) return exact.use;
  let best = entries[0];
  let bestDiff = Infinity;
  for (const entry of entries) {
    const diff = Math.abs(Number(entry.size) - d);
    if (diff < bestDiff) {
      bestDiff = diff;
      best = entry;
    }
  }
  return best.use;
}

function toolHref(
  locale: Locale,
  type: RouteShape,
  d: number,
  w: number,
  h: number,
  t?: number,
  dp?: number
): string {
  const base = locale === defaultLocale ? "/" : `/${locale}/`;
  if (type === "oval") return `${base}?t=oval&w=${w}&h=${h}`;
  if (type === "torus") return `${base}?t=torus&d=${d}&tb=${t}`;
  if (type === "ellipsoid") return `${base}?t=ellipsoid&w=${w}&h=${h}&dp=${dp}`;
  return `${base}?t=${type}&d=${d}`;
}

function arcToolHref(locale: Locale, d: number): string {
  const base = locale === defaultLocale ? "/" : `/${locale}/`;
  return `${base}?t=arc&d=${d}`;
}

function neighbourPair<T>(list: readonly T[], index: number): T[] {
  const out: T[] = [];
  if (index > 0) out.push(list[index - 1]);
  if (index >= 0 && index < list.length - 1) out.push(list[index + 1]);
  return out;
}

/**
 * Neighbour links for the current size.
 *
 * Only indexable sizes are linked: pointing at a noindex page sends the crawler
 * to a URL that will never be indexed, which is exactly the waste this site is
 * trying to remove. The lists come from the allowlist in `seo.ts`.
 */
function relatedLinks(
  locale: Locale,
  type: RouteShape,
  d: number
): { href: string; label: string }[] {
  if (type === "circle" || type === "sphere" || type === "dome") {
    const list =
      type === "circle"
        ? indexableCircleDiameters
        : type === "sphere"
          ? indexableSphereDiameters
          : indexableDomeDiameters;
    return nearestIndexableDiameter(list, d, 4).map((v) => ({
      href: localizePath(`/${type}/${v}`, locale),
      label: String(v),
    }));
  }
  if (type === "oval") {
    const index = indexableOvalPairs.findIndex(([w]) => w === d);
    return neighbourPair(indexableOvalPairs, index).map(([w, h]) => ({
      href: localizePath(`/oval/${w}/${h}`, locale),
      label: `${w}×${h}`,
    }));
  }
  if (type === "torus") {
    const index = indexableTorusCombos.findIndex(([pd]) => pd === d);
    return neighbourPair(indexableTorusCombos, index).map(([td, tt]) => ({
      href: localizePath(`/torus/${td}/${tt}`, locale),
      label: `${td}×${tt}`,
    }));
  }
  const index = indexableEllipsoidCombos.findIndex(([w]) => w === d);
  return neighbourPair(indexableEllipsoidCombos, index).map(([w, h, dp]) => ({
    href: localizePath(`/ellipsoid/${w}/${h}/${dp}`, locale),
    label: `${w}×${h}×${dp}`,
  }));
}

function guideLinks(
  locale: Locale,
  type: RouteShape
): { href: string; label: string }[] {
  if (!hasBlog(locale)) return [];
  const defs: { slug: BlogSlug; label: string }[] =
    type === "circle"
      ? [
          {
            slug: "minecraft-circle-guide",
            label: "Minecraft circle guide",
          },
          { slug: "minecraft-circle-sizes", label: "Circle size chart" },
          { slug: "minecraft-tower-guide", label: "Tower guide" },
        ]
      : type === "sphere"
        ? [
            {
              slug: "minecraft-sphere-guide",
              label: "Minecraft sphere guide",
            },
            { slug: "minecraft-circle-guide", label: "Circle guide" },
          ]
        : type === "dome"
          ? [
              { slug: "minecraft-dome-guide", label: "Minecraft dome guide" },
              { slug: "minecraft-sphere-guide", label: "Sphere guide" },
            ]
          : type === "oval"
            ? [
                {
                  slug: "minecraft-oval-guide",
                  label: "Minecraft oval guide",
                },
                { slug: "minecraft-circle-guide", label: "Circle guide" },
              ]
            : // torus / ellipsoid: no dedicated guide yet — anchor to circle + sphere
              [
                {
                  slug: "minecraft-circle-guide",
                  label: "Minecraft circle guide",
                },
                { slug: "minecraft-sphere-guide", label: "Sphere guide" },
              ];
  return defs.map((d) => ({
    href: blogPath(locale, d.slug),
    label: guideLabel(locale, d.slug, d.label),
  }));
}

function nearestByFirst<T extends readonly number[]>(
  list: readonly T[],
  d: number
): T {
  return [...list].sort((a, b) => Math.abs(a[0] - d) - Math.abs(b[0] - d))[0];
}

/**
 * Cross-links to the other shapes. Targets are the nearest *indexable* size in
 * each shape, so a link never lands on a noindex page.
 */
function otherShapeLinks(
  locale: Locale,
  type: RouteShape,
  d: number
): { href: string; labelKey: keyof Dictionary["tool"] }[] {
  const links: { href: string; labelKey: keyof Dictionary["tool"] }[] = [];
  const nearest = (list: readonly number[]) =>
    nearestIndexableDiameter(list, d, 1)[0] ?? list[0];
  if (type !== "circle") {
    links.push({
      href: localizePath(`/circle/${nearest(indexableCircleDiameters)}`, locale),
      labelKey: "circle",
    });
  }
  if (type !== "sphere") {
    links.push({
      href: localizePath(`/sphere/${nearest(indexableSphereDiameters)}`, locale),
      labelKey: "sphere",
    });
  }
  if (type !== "dome") {
    links.push({
      href: localizePath(`/dome/${nearest(indexableDomeDiameters)}`, locale),
      labelKey: "dome",
    });
  }
  if (d <= RANGES.sphere.max) {
    links.push({ href: arcToolHref(locale, d), labelKey: "arc" });
  }
  if (type !== "oval") {
    const [w, h] = nearestByFirst(indexableOvalPairs, d);
    links.push({
      href: localizePath(`/oval/${w}/${h}`, locale),
      labelKey: "oval",
    });
  }
  if (type !== "torus") {
    const [td, tt] = nearestByFirst(indexableTorusCombos, d);
    links.push({
      href: localizePath(`/torus/${td}/${tt}`, locale),
      labelKey: "torus",
    });
  }
  if (type !== "ellipsoid") {
    const [ew, eh, edp] = nearestByFirst(indexableEllipsoidCombos, d);
    links.push({
      href: localizePath(`/ellipsoid/${ew}/${eh}/${edp}`, locale),
      labelKey: "ellipsoid",
    });
  }
  return links;
}

/** One row of a 2D shape: how many blocks it needs and which columns it spans. */
function rowRuns(points: { x: number; y: number }[]) {
  const byRow = new Map<number, number[]>();
  for (const p of points) {
    const list = byRow.get(p.y);
    if (list) list.push(p.x);
    else byRow.set(p.y, [p.x]);
  }
  return [...byRow.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([, xs], index) => {
      xs.sort((a, b) => a - b);
      const runs: [number, number][] = [];
      for (const x of xs) {
        const last = runs[runs.length - 1];
        if (last && x === last[1] + 1) last[1] = x;
        else runs.push([x, x]);
      }
      return { row: index + 1, blocks: xs.length, runs };
    });
}

/**
 * Row-by-row block counts.
 *
 * This is the section that makes each size page different: the run lengths come
 * from the generated geometry, so a 15x15 page and a 21x21 page share no numbers
 * beyond the template. Builders use it to count blocks while placing them.
 */
function RowChart({
  points,
  dict,
}: {
  points: { x: number; y: number }[];
  dict: Dictionary;
}) {
  const rows = rowRuns(points);
  if (rows.length === 0) return null;
  const compact = rows.length > 24;
  const body = (
    <table className="mt-3 w-full text-left">
      <thead>
        <tr className="border-b border-mc-border">
          <th className="pb-2 pr-3 font-pixel text-[10px] uppercase tracking-wide text-cyan">
            {dict.perSize.row}
          </th>
          <th className="pb-2 pr-3 font-pixel text-[10px] uppercase tracking-wide text-cyan">
            {dict.perSize.factBlocks}
          </th>
          <th className="pb-2 font-pixel text-[10px] uppercase tracking-wide text-cyan">
            {dict.perSize.span}
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.row} className="border-b border-mc-border/40">
            <td className="py-1 pr-3 font-terminal text-sm text-muted">{r.row}</td>
            <td className="py-1 pr-3 font-terminal text-sm text-accent">{r.blocks}</td>
            <td className="py-1 font-terminal text-sm text-cyan">
              {r.runs.map(([a, b]) => (a === b ? `${a}` : `${a}–${b}`)).join(", ")}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
  return (
    <section className="mt-10">
      <h2 className="font-pixel text-[10px] uppercase tracking-wide text-cyan">
        {dict.perSize.rowsTitle}
      </h2>
      {compact ? (
        <details className="mt-3">
          <summary className="cursor-pointer text-sm text-muted">
            {rows.length} {dict.perSize.row}
          </summary>
          <div className="max-h-80 overflow-y-auto">{body}</div>
        </details>
      ) : (
        body
      )}
    </section>
  );
}

/**
 * Comparison with the neighbouring indexable sizes. The delta is the real block
 * difference, which is what people actually ask ("is 21 worth it over 15?").
 */
function CompareTable({
  entries,
  current,
  dict,
}: {
  entries: { label: string; href: string; blocks: number }[];
  current: { label: string; blocks: number };
  dict: Dictionary;
}) {
  if (entries.length === 0) return null;
  return (
    <section className="mt-10">
      <h2 className="font-pixel text-[10px] uppercase tracking-wide text-cyan">
        {dict.perSize.compareTitle}
      </h2>
      <table className="mt-3 w-full text-left">
        <thead>
          <tr className="border-b border-mc-border">
            <th className="pb-2 pr-3 font-pixel text-[10px] uppercase tracking-wide text-cyan">
              {dict.perSize.factDiameter}
            </th>
            <th className="pb-2 pr-3 font-pixel text-[10px] uppercase tracking-wide text-cyan">
              {dict.perSize.factBlocks}
            </th>
            <th className="pb-2 font-pixel text-[10px] uppercase tracking-wide text-cyan">
              {dict.perSize.difference}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-mc-border/40">
            <td className="py-1 pr-3 font-terminal text-sm text-accent">
              {current.label}
            </td>
            <td className="py-1 pr-3 font-terminal text-sm text-accent">
              {current.blocks}
            </td>
            <td className="py-1 font-terminal text-sm text-muted">&mdash;</td>
          </tr>
          {entries.map((entry) => {
            const diff = entry.blocks - current.blocks;
            return (
              <tr key={entry.href} className="border-b border-mc-border/40">
                <td className="py-1 pr-3 font-terminal text-sm">
                  <Link href={entry.href} className="pixel-link">
                    {entry.label}
                  </Link>
                </td>
                <td className="py-1 pr-3 font-terminal text-sm text-cyan">
                  {entry.blocks}
                </td>
                <td className="py-1 font-terminal text-sm text-muted">
                  {diff > 0 ? `+${diff}` : diff}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}

export default async function ShapePage(
  input: ShapePageInput
): Promise<ReactNode> {
  const resolved = resolveParams(input);
  if (!resolved) notFound();
  const { locale } = input;
  const { d, w, h, path } = resolved;
  const dict = await getDictionary(locale);
  const shapeName = dict.tool[SHAPE_KEYS[resolved.type]];
  const facts = getShapeFacts(factsInputFor(resolved));
  const shape = facts.shape;
  const dimensions = facts.dimensions.text;
  const layered = facts.isLayered;
  const blocks = facts.blockCount;
  const title = interpolate(dict.perSize.title, {
    shape: shapeName,
    dimensions,
    d: dimensions,
    blocks,
  });
  const description = interpolate(dict.perSize.desc, {
    shape: shapeName,
    dimensions,
    d: dimensions,
    blocks,
  });
  const note = getShapeNote(resolved.path, locale);
  const use = nearestUse(dict, d);
  const related = relatedLinks(locale, resolved.type, d);
  const others = otherShapeLinks(locale, resolved.type, d);
  const guides = guideLinks(locale, resolved.type);
  const stacks = facts.stackCount;
  const time = Math.max(1, Math.ceil(blocks / 60));
  const vars = {
    shape: shapeName,
    dimensions,
    d: dimensions,
    blocks,
    stacks,
    stacksLabel: stacksLabel(locale, stacks),
    time,
    timeLabel: minutesLabel(locale, time),
    use,
  };
  const shapeSteps = dict.perSize.stepsByShape[resolved.type];
  const pngName = resolved.path.slice(1).replace(/\//g, "-") + ".png";
  const pngSrc = "/shape-pngs/" + pngName;
  const pngSize = getImageSize(pngSrc);
  const flatType =
    resolved.type === "circle" ||
    resolved.type === "sphere" ||
    resolved.type === "dome"
      ? resolved.type
      : null;
  const compareList =
    flatType === "circle"
      ? indexableCircleDiameters
      : flatType === "sphere"
        ? indexableSphereDiameters
        : flatType === "dome"
          ? indexableDomeDiameters
          : [];
  const compareIndex = flatType ? compareList.indexOf(d) : -1;
  const compareEntries = flatType
    ? [compareList[compareIndex - 1], compareList[compareIndex + 1]]
        .filter((v): v is number => typeof v === "number")
        .map((v) => {
          const neighbour = generateShape({
            type: flatType,
            d: v,
            style: "outline",
          });
          return {
            label: `${v}×${v}`,
            href: localizePath(`/${flatType}/${v}`, locale),
            blocks:
              flatType === "circle"
                ? neighbour.blockCount
                : neighbour.totalBlockCount,
          };
        })
    : [];
  const faqItems = [
    {
      question: interpolate(dict.perSize.faqQ1, vars),
      answer: interpolate(dict.perSize.faqA1, vars),
    },
    {
      question: interpolate(dict.perSize.faqQ2, vars),
      answer: interpolate(dict.perSize.faqA2, vars),
    },
    {
      question: interpolate(dict.perSize.faqQ3, vars),
      answer: interpolate(dict.perSize.faqA3, vars),
    },
  ];
  const pagePath = localizePath(path, locale);
  const homeHref = locale === defaultLocale ? "/" : `/${locale}/`;
  const hubHref = localizePath(`/${resolved.type}`, locale);
  const breadcrumbItems = [
    { name: dict.siteName, item: `${SITE_URL}${homeHref}` },
    { name: shapeName, item: `${SITE_URL}${hubHref}` },
    { name: `${shapeName} ${dimensions}`, item: `${SITE_URL}${pagePath}` },
  ];
  const datasetVariables = [
    {
      "@type": "PropertyValue",
      name: "shape",
      value: resolved.type,
    },
    {
      "@type": "PropertyValue",
      name: "dimensions",
      value: dimensions,
    },
    {
      "@type": "PropertyValue",
      name: "width",
      value: facts.dimensions.width,
      unitText: "blocks",
    },
    {
      "@type": "PropertyValue",
      name: "height",
      value: facts.dimensions.height,
      unitText: "blocks",
    },
    {
      "@type": "PropertyValue",
      name: "depth",
      value: facts.dimensions.depth,
      unitText: "blocks",
    },
    ...(facts.dimensions.diameter === undefined
      ? []
      : [
          {
            "@type": "PropertyValue",
            name: "diameter",
            value: facts.dimensions.diameter,
            unitText: "blocks",
          },
        ]),
    ...(facts.dimensions.tube === undefined
      ? []
      : [
          {
            "@type": "PropertyValue",
            name: "tubeDiameter",
            value: facts.dimensions.tube,
            unitText: "blocks",
          },
        ]),
    {
      "@type": "PropertyValue",
      name: "blockCount",
      value: blocks,
      unitText: "blocks",
    },
    ...(facts.outlineBlockCount === null
      ? []
      : [
          {
            "@type": "PropertyValue",
            name: "outlineBlockCount",
            value: facts.outlineBlockCount,
            unitText: "blocks",
          },
        ]),
    {
      "@type": "PropertyValue",
      name: "firstLayerBlockCount",
      value: facts.firstLayerBlockCount,
      unitText: "blocks",
    },
    {
      "@type": "PropertyValue",
      name: "totalBlockCount",
      value: blocks,
      unitText: "blocks",
    },
    {
      "@type": "PropertyValue",
      name: "inventoryStacks",
      value: stacks,
      unitText: "stacks of 64",
    },
    {
      "@type": "PropertyValue",
      name: "layerCount",
      value: facts.layerCount,
      unitText: "layers",
    },
  ];
  return (
    <SeoShell dict={dict} locale={locale}>
      <div className="mx-auto max-w-3xl">
        <nav
          aria-label={dict.a11y.breadcrumb}
          className="mb-4 font-terminal text-xs text-muted"
        >
          <Link href={homeHref} className="pixel-link">
            {dict.siteName}
          </Link>
          <span aria-hidden="true"> / </span>
          <Link href={hubHref} className="pixel-link">
            {shapeName}
          </Link>
          <span aria-hidden="true"> / </span>
          <span>{dimensions}</span>
        </nav>
        <h1 className="pixel-shadow font-pixel text-lg text-ink sm:text-xl">
          {title}
        </h1>
        <p className="mt-4 text-base leading-7 text-muted">
          {description}
        </p>
        {note ? <p className="mt-3 text-sm leading-7 text-ink">{note}</p> : null}
        <p className="mt-3 text-sm leading-7 text-ink">
          {interpolate(dict.perSize.definition, vars)}
        </p>
        <p className="mt-2 text-sm leading-7 text-muted">
          {interpolate(dict.perSize.materials.summary, vars)}
        </p>
        <div className="mt-6">
          <a
            href={toolHref(
              locale,
              resolved.type,
              d,
              w,
              h,
              "t" in resolved ? resolved.t : undefined,
              "dp" in resolved ? resolved.dp : undefined
            )}
            rel="nofollow"
            className="mc-btn mc-btn-primary inline-block"
          >
            {dict.perSize.openTool}
          </a>
        </div>

        <section className="mc-panel pixel-corners mt-10 p-5">
          <div className="flex flex-wrap items-start gap-6">
            <BlueprintGrid shape={shape} />
            {layered && (
              <p className="font-pixel text-[10px] text-muted">
                {dict.tool.equator} · {dict.perSize.blocks}: {blocks}
              </p>
            )}
            <p className="font-terminal text-xl text-accent">
              {`${blocks} ${dict.perSize.blocks}`}
            </p>
          </div>
          <img
            src={pngSrc}
            alt={title}
            width={pngSize.width}
            height={pngSize.height}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="mt-4 h-auto max-w-full border-2 border-mc-border bg-panel-2"
          />
          {layered && (
            <div className="mt-8">
              <div className="flex flex-wrap gap-5">
                {shape.layers
                  .filter(
                    (_, index) =>
                      shape.layers.length <= 24 ||
                      index % Math.ceil(shape.layers.length / 24) === 0
                  )
                  .map((layer) => {
                    const index = shape.layers.indexOf(layer);
                    return (
                      <div key={layer.z} className="text-center">
                        <h3
                          id={`layer-${index + 1}`}
                          className="mb-1 font-pixel text-[10px] text-muted"
                        >
                          {dict.perSize.layer} {index + 1}
                        </h3>
                        <LayerGrid layer={layer} />
                      </div>
                    );
                  })}
              </div>
              <p className="mt-6 flex flex-wrap gap-x-3 gap-y-1 font-terminal text-sm text-muted">
                {shape.layers.map((layer, index) => (
                  <span key={layer.z}>
                    {index + 1}: {layer.blockCount}
                  </span>
                ))}
              </p>
              <p className="mt-6 text-sm text-muted">
                {shape.totalBlockCount} {dict.perSize.blocks}
              </p>
            </div>
          )}
        </section>

        {(resolved.type === "circle" || resolved.type === "oval") && (
          <RowChart points={shape.points} dict={dict} />
        )}

        {compareEntries.length > 0 && (
          <CompareTable
            entries={compareEntries}
            current={{ label: `${d}×${d}`, blocks }}
            dict={dict}
          />
        )}

        <section className="mc-panel-inset pixel-corners mt-10 p-4">
          <h2 className="font-pixel text-[10px] uppercase tracking-wide text-cyan">
            {dict.perSize.keyFacts}
          </h2>
          <table className="mt-3 w-full">
            <tbody>
              <tr>
                <td className="pr-4 font-pixel text-[10px] text-muted">
                  {dict.perSize.factDiameter}
                </td>
                <td className="font-terminal text-xl text-accent">{d}</td>
              </tr>
              <tr>
                <td className="pr-4 font-pixel text-[10px] text-muted">
                  {dict.perSize.factBlocks}
                </td>
                <td className="font-terminal text-xl text-accent">{blocks}</td>
              </tr>
              {resolved.type === "torus" && (
                <tr>
                  <td className="pr-4 font-pixel text-[10px] text-muted">
                    {dict.tool.tube}
                  </td>
                  <td className="font-terminal text-xl text-accent">
                    {resolved.t}
                  </td>
                </tr>
              )}
              {resolved.type === "ellipsoid" && (
                <tr>
                  <td className="pr-4 font-pixel text-[10px] text-muted">
                    {dict.tool.depth}
                  </td>
                  <td className="font-terminal text-xl text-accent">
                    {resolved.dp}
                  </td>
                </tr>
              )}
              {layered && (
                <>
                  <tr>
                    <td className="pr-4 font-pixel text-[10px] text-muted">
                      {dict.perSize.factLayers}
                    </td>
                    <td className="font-terminal text-xl text-accent">
                      {shape.layers.length}
                    </td>
                  </tr>
                  <tr>
                    <td className="pr-4 font-pixel text-[10px] text-muted">
                      {dict.perSize.factHeight}
                    </td>
                    <td className="font-terminal text-xl text-accent">
                      {shape.layers.length}
                    </td>
                  </tr>
                </>
              )}
            </tbody>
          </table>
        </section>

        <section className="mc-panel-inset pixel-corners mt-4 p-4">
          <h2 className="font-pixel text-[10px] uppercase tracking-wide text-cyan">
            {dict.perSize.materials.title}
          </h2>
          <p className="mt-3 text-sm text-muted">
            {interpolate(dict.perSize.materials.intro, vars)}
          </p>
          <p className="mt-2 text-sm leading-7 text-ink">
            {interpolate(dict.perSize.materials.summary, vars)}
          </p>
          <table className="mt-3 w-full">
            <tbody>
              <tr>
                <td className="pr-4 font-terminal text-[10px] text-muted">
                  {interpolate(dict.perSize.materials.blocks, { blocks })}
                </td>
                <td className="font-terminal text-xl text-accent">{blocks}</td>
              </tr>
              <tr>
                <td className="pr-4 font-terminal text-[10px] text-muted">
                  {interpolate(dict.perSize.materials.stacks, vars)}
                </td>
                <td className="font-terminal text-xl text-accent">{stacks}</td>
              </tr>
              <tr>
                <td className="pr-4 font-terminal text-[10px] text-muted">
                  {interpolate(dict.perSize.materials.time, vars)}
                </td>
                <td className="font-terminal text-xl text-accent">{time}</td>
              </tr>
            </tbody>
          </table>
          <p className="mt-3 text-sm text-muted">
            {interpolate(dict.perSize.materials.note[resolved.type], vars)}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-pixel text-[10px] uppercase tracking-wide text-cyan">
            {dict.perSize.howToTitle}
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted">
            {interpolate(dict.perSize.howToIntro, vars)}
          </p>
          <ol className="mt-3 list-decimal space-y-2 pl-5">
            {shapeSteps.map((step, index) => (
              <li
                key={index}
                className="font-pixel text-[10px] leading-relaxed text-ink"
              >
                {step}
              </li>
            ))}
          </ol>
          <p className="mt-3 text-sm leading-7 text-muted">
            {dict.perSize.builderTip}
          </p>
          {resolved.type === "circle" && (
            <>
              <p className="mt-2 text-sm leading-7 text-muted">
                {interpolate(dict.perSize.thicknessTip, vars)}
              </p>
              <p className="mt-2 text-sm leading-7 text-muted">
                {dict.perSize.innerTip}
              </p>
            </>
          )}
          <p className="mt-4 font-pixel text-[10px] uppercase tracking-wide text-cyan">
            {dict.perSize.setblockTitle}
          </p>
          <p className="mt-2 text-sm leading-7 text-muted">
            {interpolate(dict.perSize.setblockBody, vars)}
          </p>
          <pre className="mt-3 inline-block border-2 border-mc-border bg-panel-2 p-3 font-terminal text-lg leading-7 text-cyan">
            /setblock 0 64 0 minecraft:stone
          </pre>
        </section>

        {guides.length > 0 && (
          <section className="mt-10">
            <h2 className="font-pixel text-[10px] uppercase tracking-wide text-cyan">
              {dict.perSize.relatedGuides}
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {guides.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="mc-btn px-2! py-1! text-[10px]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </section>
        )}

        <section className="mt-10">
          <h2 className="font-pixel text-[10px] uppercase tracking-wide text-cyan">
            {dict.perSize.usageTitle}
          </h2>
          <p className="mt-3 text-sm text-muted">
            {interpolate(dict.perSize.usageIntro, vars)}{" "}
            <span className="font-bold text-accent">{use}</span>
          </p>
        </section>

        {related.length > 0 && (
          <section className="mt-10">
            <h2 className="font-pixel text-[10px] uppercase tracking-wide text-cyan">
              {dict.perSize.related}
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {related.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="mc-btn px-2! py-1! text-[10px]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </section>
        )}

        <section className="mt-10">
          <h2 className="font-pixel text-[10px] uppercase tracking-wide text-cyan">
            {dict.perSize.otherShapes}
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {others.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                rel={link.href.includes("?") ? "nofollow" : undefined}
                className="mc-btn px-2! py-1! text-[10px]"
              >
                {dict.tool[link.labelKey]}
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-pixel text-[10px] uppercase tracking-wide text-cyan">
            {dict.faq.title}
          </h2>
          <div className="mt-4 flex flex-col gap-5">
            {faqItems.map((item) => (
              <div key={item.question}>
                <p className="font-pixel text-[10px] leading-relaxed text-accent">
                  {item.question}
                </p>
                <p className="mt-2 text-sm leading-7 text-muted">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        <SizeGuide dict={dict} />

        <SeoJsonLd
          dict={dict}
          locale={locale}
          path={path}
          title={title}
          description={description}
          image={`${SITE_URL}/shape-pngs/${pngName}`}
          breadcrumbItems={breadcrumbItems}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "@id": `${SITE_URL}${pagePath}#faq`,
              mainEntity: faqItems.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: item.answer,
                },
              })),
            }).replace(/</g, "\\u003c"),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              "@id": SCHEMA_IDS.application,
              name: dict.siteName,
              description,
              url: `${SITE_URL}${localizePath(path, locale)}`,
              image: `${SITE_URL}/shape-pngs/${pngName}`,
              applicationCategory: "UtilitiesApplication",
              operatingSystem: "Web",
              inLanguage: HREFLANG_MAP[locale],
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
              },
              publisher: { "@id": SCHEMA_IDS.organization },
            }).replace(/</g, "\\u003c"),
          }}
        />

        {/*
          Machine-readable facts for this exact size. Answer engines that
          answer "how many blocks do I need for a 101 circle" need the number
          as a value, not as prose inside a paragraph. Keeping it in a
          dedicated Dataset node lets a crawler read the number directly
          instead of parsing the page text.
        */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Dataset",
              "@id": `${SITE_URL}${pagePath}#dataset`,
              name: `${shapeName} ${dimensions} — block count and blueprint`,
              description: `Exact block counts for a ${shapeName.toLowerCase()} with dimensions ${dimensions}, computed by the CircleGen geometry engine.`,
              url: `${SITE_URL}${localizePath(path, locale)}`,
              creator: { "@id": SCHEMA_IDS.organization },
              isAccessibleForFree: true,
              license: "https://opensource.org/licenses/MIT",
              variableMeasured: datasetVariables,
              variableMentioned: {
                "@type": "Thing",
                name: "Minecraft",
                alternateName: "Minecraft Java Edition and Bedrock Edition",
              },
            }).replace(/</g, "\\u003c"),
          }}
        />
      </div>
    </SeoShell>
  );
}
