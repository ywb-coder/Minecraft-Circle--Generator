import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "@/components/StaticLink";
import { getDictionary, type Dictionary } from "@/lib/i18n/dictionaries";
import { defaultLocale, type Locale } from "@/lib/i18n/locales";
import { interpolate, minutesLabel, stacksLabel } from "@/lib/i18n/format";
import { SITE_URL } from "@/lib/config";
import { getShapeFacts, type ShapeFactInput } from "@/lib/shape-facts";
import {
  blogPath,
  guideLabel,
  hasBlog,
  type BlogSlug,
} from "@/lib/blog-content";
import { pageSocialMetadata } from "@/lib/metadata";
import { breadcrumbSchemaId } from "@/lib/schema-entities";
import {
  hreflangMap,
  HUB_SHAPES,
  indexableCircleDiameters,
  indexableDomeDiameters,
  indexableEllipsoidCombos,
  indexableOvalPairs,
  indexableSphereDiameters,
  indexableTorusCombos,
  localizePath,
} from "@/lib/seo";
import SeoShell from "./shell";

export type HubShape = (typeof HUB_SHAPES)[number];

const HUB_GUIDES: Record<HubShape, { slug: BlogSlug; label: string }[]> = {
  circle: [
    { slug: "minecraft-circle-guide", label: "Minecraft circle guide" },
    { slug: "minecraft-circle-sizes", label: "Circle size chart" },
  ],
  sphere: [{ slug: "minecraft-sphere-guide", label: "Minecraft sphere guide" }],
  dome: [{ slug: "minecraft-dome-guide", label: "Minecraft dome guide" }],
  oval: [{ slug: "minecraft-oval-guide", label: "Minecraft oval guide" }],
  torus: [{ slug: "minecraft-circle-guide", label: "Minecraft circle guide" }],
  ellipsoid: [
    { slug: "minecraft-sphere-guide", label: "Minecraft sphere guide" },
  ],
};

const SHAPE_IMAGES: Record<HubShape, string> = {
  circle: "/shape-pngs/circle-33.png",
  sphere: "/shape-pngs/sphere-21.png",
  dome: "/shape-pngs/dome-21.png",
  oval: "/shape-pngs/oval-21-9.png",
  torus: "/shape-pngs/torus-21-4.png",
  ellipsoid: "/shape-pngs/ellipsoid-15-11-7.png",
};

const SHAPE_KEYS: Record<HubShape, keyof Dictionary["tool"]> = {
  circle: "circle",
  sphere: "sphere",
  dome: "dome",
  oval: "oval",
  torus: "torus",
  ellipsoid: "ellipsoid",
};

const SAMPLE_INPUTS: Record<HubShape, ShapeFactInput> = {
  circle: { type: "circle", d: 21 },
  sphere: { type: "sphere", d: 21 },
  dome: { type: "dome", d: 21 },
  oval: { type: "oval", w: 21, h: 9 },
  torus: { type: "torus", d: 21, t: 4 },
  ellipsoid: { type: "ellipsoid", w: 15, h: 11, dp: 7 },
};

type Entry = {
  label: string;
  href: string;
  blocks: number;
  layers: number | null;
};

/**
 * One row per indexable size.
 *
 * Only allowlisted sizes appear here: a hub that links to noindex pages would
 * hand the crawler 250 dead ends on every visit. Numbers come from the same
 * generator the size pages use, so the hub and the page can never disagree.
 */
function entries(type: HubShape, locale: Locale): Entry[] {
  const gen = (input: ShapeFactInput) => getShapeFacts(input);
  if (type === "circle") {
    return indexableCircleDiameters.map((d) => {
      const shape = gen({ type: "circle", d });
      return {
        label: `${d}×${d}`,
        href: localizePath(`/circle/${d}`, locale),
        blocks: shape.blockCount,
        layers: null,
      };
    });
  }
  if (type === "sphere" || type === "dome") {
    const list =
      type === "sphere" ? indexableSphereDiameters : indexableDomeDiameters;
    return list.map((d) => {
      const shape = gen({ type, d });
      return {
        label: `${d}×${d}`,
        href: localizePath(`/${type}/${d}`, locale),
        blocks: shape.blockCount,
        layers: shape.layerCount,
      };
    });
  }
  if (type === "oval") {
    return indexableOvalPairs.map(([w, h]) => {
      const shape = gen({ type: "oval", w, h });
      return {
        label: `${w}×${h}`,
        href: localizePath(`/oval/${w}/${h}`, locale),
        blocks: shape.blockCount,
        layers: null,
      };
    });
  }
  if (type === "torus") {
    return indexableTorusCombos.map(([d, t]) => {
      const shape = gen({ type: "torus", d, t });
      return {
        label: `${d}×${d} · ${t}`,
        href: localizePath(`/torus/${d}/${t}`, locale),
        blocks: shape.blockCount,
        layers: shape.layerCount,
      };
    });
  }
  return indexableEllipsoidCombos.map(([w, h, dp]) => {
    const shape = gen({ type: "ellipsoid", w, h, dp });
    return {
      label: `${w}×${h}×${dp}`,
      href: localizePath(`/ellipsoid/${w}/${h}/${dp}`, locale),
      blocks: shape.blockCount,
      layers: shape.layerCount,
    };
  });
}

export async function shapeHubMetadata({
  type,
  locale,
}: {
  type: HubShape;
  locale: Locale;
}): Promise<Metadata> {
  const dict = await getDictionary(locale);
  const shape = dict.tool[SHAPE_KEYS[type]];
  const title = `Minecraft ${shape} — ${dict.hub.allSizes} | CircleGen`;
  const description = `${shape}: ${dict.hub.intro}`;
  const canonicalUrl = `${SITE_URL}${localizePath(`/${type}`, locale)}`;
  const social = pageSocialMetadata({
    title,
    description,
    path: localizePath(`/${type}`, locale),
    locale,
    image: SHAPE_IMAGES[type],
  });
  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: hreflangMap(`/${type}`),
    },
    ...social,
  };
}

export default async function ShapeHub({
  type,
  locale,
}: {
  type: HubShape;
  locale: Locale;
}): Promise<ReactNode> {
  const dict = await getDictionary(locale);
  const shape = dict.tool[SHAPE_KEYS[type]];
  const title = `Minecraft ${shape} — ${dict.hub.allSizes} | CircleGen`;
  const rows = entries(type, locale);
  const sample = getShapeFacts(SAMPLE_INPUTS[type]);
  const sampleStacks = sample.stackCount;
  const sampleTime = Math.max(1, Math.ceil(sample.blockCount / 240));
  const sampleVars = {
    shape,
    d: sample.dimensions.text,
    dimensions: sample.dimensions.text,
    blocks: sample.blockCount,
    stacks: sampleStacks,
    stacksLabel: stacksLabel(locale, sampleStacks),
    time: sampleTime,
    timeLabel: minutesLabel(locale, sampleTime),
    use: dict.sizeGuide.entries[1]?.use ?? "",
  };
  const hubFaq = [
    {
      question: interpolate(dict.perSize.faqQ1, sampleVars),
      answer: interpolate(dict.perSize.faqA1, sampleVars),
    },
    {
      question: interpolate(dict.perSize.faqQ2, sampleVars),
      answer: interpolate(dict.perSize.faqA2, sampleVars),
    },
    {
      question: interpolate(dict.perSize.faqQ3, sampleVars),
      answer: interpolate(dict.perSize.faqA3, sampleVars),
    },
  ];
  const toolHref = locale === defaultLocale ? "/" : `/${locale}/`;
  const hubPath = localizePath(`/${type}`, locale);
  const homeHref = locale === defaultLocale ? "/" : `/${locale}/`;
  const relatedGuides = hasBlog(locale) ? HUB_GUIDES[type] : [];
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}${hubPath}#faq`,
    mainEntity: hubFaq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
  const listJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${SITE_URL}${hubPath}#item-list`,
    name: title,
    numberOfItems: rows.length,
    itemListElement: rows.map((row, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: row.label,
      url: `${SITE_URL}${row.href}`,
    })),
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": breadcrumbSchemaId(hubPath),
    itemListElement: [
      { "@type": "ListItem", position: 1, name: dict.siteName, item: `${SITE_URL}${homeHref}` },
      { "@type": "ListItem", position: 2, name: title, item: `${SITE_URL}${hubPath}` },
    ],
  };

  return (
    <SeoShell dict={dict} locale={locale}>
      <div className="mx-auto max-w-3xl">
        <nav aria-label={dict.a11y.breadcrumb} className="mb-4 font-terminal text-xs text-muted">
          <Link href={homeHref} className="pixel-link">{dict.siteName}</Link>
          <span aria-hidden="true"> / </span>
          <span>{title}</span>
        </nav>
        <h1 className="pixel-shadow font-pixel text-lg text-ink sm:text-xl">
          {title}
        </h1>
        <p className="mt-4 text-base leading-7 text-muted">{dict.hub.intro}</p>
        <div className="mt-6">
          <a href={toolHref} className="mc-btn mc-btn-primary inline-block">
            {dict.perSize.openTool}
          </a>
        </div>

        <section className="mc-panel pixel-corners mt-10 p-5">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-mc-border">
                <th className="pb-3 pr-4 font-pixel text-[10px] uppercase tracking-wide text-cyan">
                  {dict.perSize.factDiameter}
                </th>
                <th className="pb-3 pr-4 font-pixel text-[10px] uppercase tracking-wide text-cyan">
                  {dict.perSize.factBlocks}
                </th>
                <th className="pb-3 font-pixel text-[10px] uppercase tracking-wide text-cyan">
                  {dict.perSize.factLayers}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.href} className="border-b border-mc-border/40">
                  <td className="py-2 pr-4 font-terminal text-sm">
                    <Link href={row.href} className="pixel-link">
                      {row.label}
                    </Link>
                  </td>
                  <td className="py-2 pr-4 font-terminal text-sm text-accent">
                    {row.blocks}
                  </td>
                  <td className="py-2 font-terminal text-sm text-cyan">
                    {row.layers ?? "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="mc-panel pixel-corners mt-8 p-5">
          <h2 className="font-pixel text-[10px] uppercase tracking-wide text-cyan">
            {dict.perSize.keyFacts}
          </h2>
          <p className="mt-3 text-sm leading-7 text-ink">
            {interpolate(dict.perSize.definition, sampleVars)}
          </p>
          <p className="mt-2 text-sm leading-7 text-muted">
            {interpolate(dict.perSize.materials.note[type], sampleVars)}
          </p>
        </section>

        <section className="mt-8">
          <h2 className="font-pixel text-[10px] uppercase tracking-wide text-cyan">
            {dict.perSize.materials.title}
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted">
            {interpolate(dict.perSize.materials.intro, sampleVars)}
          </p>
          <p className="mt-2 text-sm leading-7 text-ink">
            {interpolate(dict.perSize.materials.summary, sampleVars)}
          </p>
        </section>

        <section className="mt-8">
          <h2 className="font-pixel text-[10px] uppercase tracking-wide text-cyan">
            {dict.perSize.howToTitle}
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted">
            {interpolate(dict.perSize.howToIntro, sampleVars)}
          </p>
          <ol className="mt-3 list-decimal space-y-2 pl-5">
            {dict.perSize.stepsByShape[type].map((step) => (
              <li
                key={step}
                className="font-pixel text-[10px] leading-relaxed text-ink"
              >
                {step}
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-8">
          <h2 className="font-pixel text-[10px] uppercase tracking-wide text-cyan">
            {dict.perSize.usageTitle}
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted">
            {interpolate(dict.perSize.usageIntro, sampleVars)}
          </p>
        </section>

        <section className="mt-8">
          <h2 className="font-pixel text-[10px] uppercase tracking-wide text-cyan">
            {dict.tool.builder}
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted">
            {dict.perSize.builderTip}
          </p>
          {type === "circle" && (
            <>
              <p className="mt-2 text-sm leading-7 text-muted">
                {interpolate(dict.perSize.thicknessTip, sampleVars)}
              </p>
              <p className="mt-2 text-sm leading-7 text-muted">
                {dict.perSize.innerTip}
              </p>
            </>
          )}
        </section>

        {type === "circle" && (
          <section className="mt-8">
            <h2 className="font-pixel text-[10px] uppercase tracking-wide text-cyan">
              {dict.sizeGuide.title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              {dict.sizeGuide.intro}
            </p>
            <ul className="mt-3 grid gap-1 sm:grid-cols-2">
              {dict.sizeGuide.entries.map((entry) => (
                <li key={entry.size} className="font-terminal text-sm text-muted">
                  <span className="text-accent">{entry.size}</span> — {entry.use}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-8" id="faq">
          <h2 className="font-pixel text-[10px] uppercase tracking-wide text-cyan">
            {dict.faq.title}
          </h2>
          <div className="mt-4 flex flex-col gap-5">
            {hubFaq.map((item) => (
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

        {relatedGuides.length > 0 && (
          <section className="mt-8">
            <h2 className="font-pixel text-[10px] uppercase tracking-wide text-cyan">
              {dict.footer.blog}
            </h2>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              {relatedGuides.map((guide) => (
                <li key={guide.slug}>
                  <Link
                    href={blogPath(locale, guide.slug)}
                    className="pixel-link text-sm"
                  >
                    {guideLabel(locale, guide.slug, guide.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(listJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      </div>
    </SeoShell>
  );
}
