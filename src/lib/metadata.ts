import type { Metadata } from "next";
import { SITE_URL } from "./config";
import type { Locale } from "./i18n/locales";

const OG_LOCALES: Record<Locale, string> = {
  en: "en_US",
  de: "de_DE",
  es: "es_ES",
  fr: "fr_FR",
  pt: "pt_BR",
  tr: "tr_TR",
  it: "it_IT",
  ru: "ru_RU",
  pl: "pl_PL",
  id: "id_ID",
  zh: "zh_CN",
};

export interface PageSocialInput {
  title: string;
  description: string;
  path: string;
  locale: Locale;
  image: string;
  type?: "website" | "article";
}

export function pageSocialMetadata({
  title,
  description,
  path,
  locale,
  image,
  type = "website",
}: PageSocialInput): Pick<Metadata, "openGraph" | "twitter"> {
  const url = `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
  return {
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: "CircleGen",
      locale: OG_LOCALES[locale],
      images: [{ url: image }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
