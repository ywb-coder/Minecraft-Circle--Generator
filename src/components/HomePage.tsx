import Link from "@/components/StaticLink";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { defaultLocale, type Locale } from "@/lib/i18n/locales";
import {
  CONTENT_UPDATED,
  LAUNCH_DATE,
  SITE_URL,
  SOURCES,
} from "@/lib/config";
import { HREFLANG_MAP } from "@/lib/config";
import { HUB_SHAPES } from "@/lib/seo";
import { SCHEMA_IDS, organizationSchema, websiteSchema } from "@/lib/schema-entities";
import LangSync from "./LangSync";
import CircleTool from "./tool/CircleTool";
import SizeGuideTable from "./tool/SizeGuideTable";
import SpanishGuide from "./SpanishGuide";
import FrenchGuide from "./FrenchGuide";
import ComparisonSection from "./ComparisonSection";
import SiteFooter from "./SiteFooter";
import ConsentGate from "./ConsentGate";
import { blogIndexPath } from "@/lib/blog-content";

export default function HomePage({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: Locale;
}) {
  const hrefFor = (l: Locale) => (l === defaultLocale ? "/" : `/${l}/`);

  const langPath = hrefFor(locale);
  const inLanguage = HREFLANG_MAP[locale];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}${langPath}#faq`,
    mainEntity: dict.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  const webSiteJsonLd = {
    "@context": "https://schema.org",
    ...websiteSchema(),
    publisher: { "@id": SCHEMA_IDS.organization },
    inLanguage,
  };

  const webApplicationJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: dict.siteName,
    url: `${SITE_URL}${langPath}`,
    description: dict.meta.description,
    applicationCategory: "GameApplication",
    operatingSystem: "Web Browser",
    image: [`${SITE_URL}/og-image.webp`],
    screenshot: `${SITE_URL}/og-image.webp`,
    "@id": SCHEMA_IDS.application,
    publisher: { "@id": SCHEMA_IDS.organization },
    inLanguage,
    datePublished: LAUNCH_DATE,
    dateModified: CONTENT_UPDATED,
  };

  const organizationJsonLd = {
    "@context": "https://schema.org",
    ...organizationSchema(),
    contactPoint: {
      "@type": "ContactPoint",
      url: SITE_URL + "/contact/",
      contactType: "customer support",
    },
  };

  const escapeJsonLd = (data: unknown) =>
    JSON.stringify(data).replace(/</g, "\\u003c");

  const sizeButtons = dict.sizeGuide.entries.slice(0, 5);

  return (
    <div className="flex min-h-full flex-col">
      <LangSync lang={locale} />

      <header className="border-b-4 border-mc-border bg-panel-2">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4">
          <Link
            href={hrefFor(locale)}
            className="flex items-center gap-3"
          >
            <span className="grid h-8 w-8 place-items-center bg-accent shadow-[3px_3px_0_rgba(0,0,0,0.5)]">
              <span className="font-pixel text-[8px] text-(--accent-ink)">CG</span>
            </span>
            <span className="font-pixel text-[10px] text-ink">
              {dict.siteName}
            </span>
          </Link>
          <nav className="flex items-center gap-3 sm:gap-4">
            <a href="#tool" className="font-pixel text-[10px] text-ink hover:text-accent">
              {dict.nav.tool}
            </a>
            <Link href={blogIndexPath(locale)} className="font-pixel text-[10px] text-ink hover:text-accent">
              {dict.nav.guides}
            </Link>
            <a href="#faq" className="hidden font-pixel text-[10px] text-ink hover:text-accent sm:inline">
              {dict.nav.faq}
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="mx-auto max-w-5xl px-4 pt-16 pb-10 text-center">
          <h1 className="mx-auto max-w-3xl font-pixel text-xl leading-relaxed text-ink pixel-shadow sm:text-2xl">
            {dict.hero.title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted">
            {dict.hero.subtitle}
          </p>
          <div className="mx-auto mt-8 h-1 w-full bg-accent" />
        </section>

        <section className="mx-auto max-w-5xl px-4 pb-12">
          <h2 className="font-pixel text-sm text-ink pixel-shadow">
            {dict.tool.shape}
          </h2>
          <nav aria-label={dict.tool.shape} className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {HUB_SHAPES.map((shapeType) => {
              const shape = dict.tool[shapeType];
              const href =
                locale === "en" ? `/${shapeType}/` : `/${locale}/${shapeType}/`;
              return (
                <Link
                  key={shapeType}
                  href={href}
                  className="mc-btn w-full px-3! py-1! text-center"
                >
                  <span className="font-pixel text-[10px]">
                    Minecraft {shape}
                  </span>
                  <span className="ml-2 font-terminal text-xs text-muted">
                    {dict.hub.allSizes}
                  </span>
                </Link>
              );
            })}
            <a
              href={`${hrefFor(locale)}?t=arc&d=25`}
              className="mc-btn w-full px-3! py-1! text-center"
            >
              <span className="font-pixel text-[10px]">Minecraft {dict.tool.arc}</span>
              <span className="ml-2 font-terminal text-xs text-muted">{dict.nav.tool}</span>
            </a>
          </nav>
        </section>

        

        <section id="tool" className="mx-auto max-w-5xl px-4 pb-16">
          <div className="mc-panel pixel-corners blueprint-grid p-4">
            <CircleTool dict={dict} />
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 pb-16">
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href={`${langPath}circle/33/`}
              className="shrink-0 border-2 border-mc-border bg-panel-2"
            >
              <img
                src="/shape-pngs/circle-33.png"
                alt={`${dict.tool.example}: Minecraft ${dict.tool.circle} 33x33`}
                width={449}
                height={449}
                loading="eager"
                decoding="async"
                className="h-36 w-36"
              />
            </Link>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-pixel text-[10px] text-muted">{dict.tool.example} 33x33</span>
              {sizeButtons.map((entry) => (
                <Link
                  key={entry.size}
                  href={`${langPath}circle/${entry.size}/`}
                  title={entry.use}
                  className="mc-btn px-3! py-1!"
                >
                  <span className="font-pixel text-[10px]">
                    {entry.size}x{entry.size} {dict.tool.circle}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {locale === "es" && <SpanishGuide />}
        {locale === "fr" && <FrenchGuide />}

        <section className="mx-auto max-w-5xl px-4 pb-10">
          <div className="mc-panel pixel-corners p-5">
            <h2 className="font-pixel text-sm text-ink pixel-shadow">
              {dict.home.howToTitle}
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              {dict.home.howToIntro}
            </p>
            <ol className="mt-4 flex flex-col gap-3">
              {dict.home.howTo.map((step, i) => (
                <li key={i} className="flex items-baseline gap-3 text-sm leading-7 text-ink">
                  <span className="font-terminal text-xl text-accent">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 pb-10">
          <div className="mc-panel pixel-corners p-5">
            <h2 className="font-pixel text-[10px] text-accent">
              {dict.home.answerTitle}
            </h2>
            <p className="mt-3 text-sm leading-7 text-ink">
              {dict.home.answer1}
            </p>
            <p className="mt-3 text-sm leading-7 text-muted">
              {dict.home.answer2}
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 pb-16">
          <h2 className="font-pixel text-sm text-ink pixel-shadow">
            {dict.home.sourcesTitle}
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted">
            {dict.home.sourcesIntro}
          </p>
          <ul className="mt-4 list-disc pl-6 text-sm leading-7 text-ink">
            {SOURCES.map((source) => (
              <li key={source.url} className="my-1">
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pixel-link"
                >
                  {source.name}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <ComparisonSection dict={dict} />

        <section id="faq" className="mx-auto max-w-5xl px-4 pb-16">
          <h2 className="font-pixel text-sm text-ink pixel-shadow">
            {dict.faq.title}
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted">{dict.faq.intro}</p>
          <div className="mt-6 flex flex-col gap-6">
            {dict.faq.items.map((item, i) => (
              <div key={i}>
                <p className="font-pixel text-[10px] leading-relaxed text-accent">
                  {item.q}
                </p>
                <p className="mt-2 text-sm leading-6 text-muted">{item.a}</p>
              </div>
            ))}
          </div>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: escapeJsonLd(faqJsonLd),
            }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: escapeJsonLd(webSiteJsonLd),
            }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: escapeJsonLd(webApplicationJsonLd),
            }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: escapeJsonLd(organizationJsonLd),
            }}
          />
        </section>
      </main>

      <SiteFooter dict={dict} locale={locale} />
      <ConsentGate />
    </div>
  );
}
