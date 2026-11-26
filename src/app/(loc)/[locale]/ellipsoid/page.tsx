import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ShapeHub, { shapeHubMetadata } from "@/app/_seo/shape-hub";
import { defaultLocale, isLocale, subpathLocales } from "@/lib/i18n/locales";

export function generateStaticParams() {
  return subpathLocales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale) || locale === defaultLocale) return {};
  return shapeHubMetadata({ type: "ellipsoid", locale });
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale) || locale === defaultLocale) notFound();
  return <ShapeHub type="ellipsoid" locale={locale} />;
}
