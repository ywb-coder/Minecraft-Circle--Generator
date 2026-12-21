import type { Metadata } from "next";
import RootDocument from "@/app/_seo/root-document";
import { rootMetadata } from "@/app/_seo/root-metadata";
import { HREFLANG_MAP } from "@/lib/config";
import { isLocale } from "@/lib/i18n/locales";
import "@/app/globals.css";

export const metadata: Metadata = rootMetadata;

/**
 * Root layout for every localized route (`/de/`, `/fr/`, `/pt/`, `/ru/`, ...).
 *
 * This layout sits at the `[locale]` segment itself, so it — unlike a shared
 * app-root layout — actually receives `params.locale` and can emit the correct
 * `<html lang>` for the server-rendered document.
 */
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  // Use the same BCP 47 tag as hreflang/og:locale (zh -> zh-CN) so every
  // language signal on the page agrees.
  const lang = isLocale(locale) ? HREFLANG_MAP[locale] : "en";
  return <RootDocument lang={lang}>{children}</RootDocument>;
}
