import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HomePage from "@/components/HomePage";
import { getDictionary } from "@/lib/i18n/dictionaries";
import {
  defaultLocale,
  isLocale,
  subpathLocales,
} from "@/lib/i18n/locales";
import { SITE_URL } from "@/lib/config";
import { metadataOverride } from "@/lib/metadata-overrides";
import { pageSocialMetadata } from "@/lib/metadata";
import { hreflangMap, localizePath } from "@/lib/seo";

export function generateStaticParams() {
  return subpathLocales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  const override = metadataOverride(locale, "/");
  const title = override?.title ?? dict.meta.title;
  const description = override?.description ?? dict.meta.description;
  return {
    // absolute: bypass the root layout's "%s | CircleGen" template so the
    // localized homepage gets the full ~60-char SERP title budget.
    title: { absolute: title },
    description,
    alternates: {
      canonical: SITE_URL + localizePath("/", locale),
      languages: hreflangMap("/"),
    },
    ...pageSocialMetadata({
      title,
      description,
      path: localizePath("/", locale),
      locale,
      image: "/og-image.webp",
    }),
  };
}

export default async function LocalePage({
  params,
}: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale) || locale === defaultLocale) {
    notFound();
  }
  const dict = await getDictionary(locale);
  return <HomePage dict={dict} locale={locale} />;
}
