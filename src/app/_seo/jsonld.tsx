import {
  HREFLANG_MAP,
  SITE_URL,
} from "@/lib/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/locales";
import { localizePath } from "@/lib/seo";
import {
  SCHEMA_IDS,
  breadcrumbSchemaId,
  pageSchemaId,
} from "@/lib/schema-entities";

type BreadcrumbItem = { name: string; item: string };

export default function SeoJsonLd({
  dict,
  locale,
  path,
  title,
  description,
  image,
  breadcrumbItems,
}: {
  dict: Dictionary;
  locale: Locale;
  path: string;
  title: string;
  description: string;
  image?: string;
  breadcrumbItems?: BreadcrumbItem[];
}) {
  const url = `${SITE_URL}${localizePath(path, locale)}`;
  const imageUrl = image ?? `${SITE_URL}/og-image.webp`;
  const homeUrl = `${SITE_URL}${localizePath("/", locale)}`;
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": breadcrumbSchemaId(localizePath(path, locale)),
    itemListElement: (
      breadcrumbItems ?? [
        { name: dict.siteName, item: homeUrl },
        { name: title, item: url },
      ]
    ).map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.item,
    })),
  };
  const webpage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": pageSchemaId(localizePath(path, locale)),
    name: title,
    description,
    url,
    image: [imageUrl],
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: imageUrl,
    },
    inLanguage: HREFLANG_MAP[locale],
    publisher: { "@id": SCHEMA_IDS.organization },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webpage) }}
      />
    </>
  );
}
