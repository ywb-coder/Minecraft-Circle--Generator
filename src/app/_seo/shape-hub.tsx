import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "@/components/StaticLink";
import { getDictionary, type Dictionary } from "@/lib/i18n/dictionaries";
import { defaultLocale, type Locale } from "@/lib/i18n/locales";
import { SITE_URL } from "@/lib/config";
import { getShapeFacts, type ShapeFactInput } from "@/lib/shape-facts";
import {
  hreflangMap,
  indexableCircleDiameters,
  indexableDomeDiameters,
  indexableEllipsoidCombos,
  indexableOvalPairs,
  indexableSphereDiameters,
  indexableTorusCombos,
  localizePath,
} from "@/lib/seo";
import SeoShell from "./shell";

export type HubShape = "circle" | "sphere" | "dome" | "oval" | "torus" | "ellipsoid";

const SHAPE_KEYS: Record<HubShape, keyof Dictionary["tool"]> = {
  circle: "circle",
  sphere: "sphere",
  dome: "dome",
  oval: "oval",
  torus: "torus",
  ellipsoid: "ellipsoid",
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
  const title = `${shape} — ${dict.hub.allSizes}`;
  const canonicalUrl = `${SITE_URL}${localizePath(`/${type}`, locale)}`;
  return {
    title,
    description: dict.hub.intro,
    alternates: {
      canonical: canonicalUrl,
      languages: hreflangMap(`/${type}`),
    },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      title,
      description: dict.hub.intro,
      siteName: dict.siteName,
      images: [{ url: "/og-image.webp", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: dict.hub.intro,
      images: ["/og-image.webp"],
    },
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
  const rows = entries(type, locale);
  const toolHref = locale === defaultLocale ? "/" : `/${locale}/`;
  const listJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${shape} — ${dict.hub.allSizes}`,
    numberOfItems: rows.length,
    itemListElement: rows.map((row, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: row.label,
      url: `${SITE_URL}${row.href}`,
    })),
  };

  return (
    <SeoShell dict={dict} locale={locale}>
      <div className="mx-auto max-w-3xl">
        <h1 className="pixel-shadow font-pixel text-lg text-ink sm:text-xl">
          {shape} — {dict.hub.allSizes}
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

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(listJsonLd) }}
        />
      </div>
    </SeoShell>
  );
}
