import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactSections } from "@/components/portfolio/page-sections";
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

  return buildLocaleMetadata(locale, getLocalizedPath(locale, "contact"), {
    title: siteCopy[locale].labels.contact,
    description: siteCopy[locale].contactPositioning,
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  return <ContactSections locale={locale} />;
}
