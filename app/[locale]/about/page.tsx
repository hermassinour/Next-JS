import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutSections } from "@/components/portfolio/page-sections";
import { siteCopy } from "@/data/portfolio";
import { getLocalizedPath, isLocale } from "@/lib/locale";
import { buildLocaleMetadata } from "@/lib/seo";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return {};
  }

  return buildLocaleMetadata(locale, getLocalizedPath(locale, "about"), {
    title: siteCopy[locale].labels.about,
    description: siteCopy[locale].shortBio,
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  return <AboutSections locale={locale} />;
}
