import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomeSections } from "@/components/portfolio/page-sections";
import { StickyContactButton } from "@/components/portfolio/sticky-contact";
import { siteCopy, type Locale } from "@/data/portfolio";
import { isLocale } from "@/lib/locale";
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

  const copy = siteCopy[locale];
  return buildLocaleMetadata(locale, "", {
    title: copy.seo.siteTitle,
    description: copy.seo.description,
    keywords: copy.seo.keywords,
  });
}

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <>
      <HomeSections locale={locale as Locale} />
      <StickyContactButton locale={locale as Locale} label={siteCopy[locale as Locale].labels.contact} />
    </>
  );
}
