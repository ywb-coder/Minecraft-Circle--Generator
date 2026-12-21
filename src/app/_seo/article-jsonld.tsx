import { HREFLANG_MAP, SITE_NAME, SITE_URL } from "@/lib/config";
import { blogIndexPath } from "@/lib/blog-content";
import {
  SCHEMA_IDS,
  breadcrumbSchemaId,
  pageSchemaId,
} from "@/lib/schema-entities";
import type { Locale } from "@/lib/i18n/locales";

function absoluteImage(image: string): string {
  if (/^https?:\/\//i.test(image)) return image;
  return `${SITE_URL}${image.startsWith("/") ? image : `/${image}`}`;
}

function serialize(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function ArticleJsonLd({
  title,
  description,
  path,
  locale,
  images,
  published,
  updated,
}: {
  title: string;
  description: string;
  path: string;
  locale: Locale;
  images: string[];
  published: string;
  updated: string;
}) {
  const url = `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
  const homeUrl = `${SITE_URL}${locale === "en" ? "/" : `/${locale}/`}`;
  const blogUrl = `${SITE_URL}${blogIndexPath(locale)}`;
  const article = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: title,
    description,
    image: images.map(absoluteImage),
    datePublished: published,
    dateModified: updated,
    author: { "@id": SCHEMA_IDS.organization },
    publisher: { "@id": SCHEMA_IDS.organization },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageSchemaId(path),
    },
    inLanguage: HREFLANG_MAP[locale],
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": breadcrumbSchemaId(path),
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: SITE_NAME,
        item: homeUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: blogUrl,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: title,
        item: url,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serialize(article) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serialize(breadcrumb) }}
      />
    </>
  );
}
