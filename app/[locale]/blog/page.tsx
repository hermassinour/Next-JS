import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LearningSections } from "@/components/portfolio/page-sections";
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

  return buildLocaleMetadata(locale, getLocalizedPath(locale, "blog"), {
    title: siteCopy[locale].labels.blog,
    description: siteCopy[locale].home.blogIntro,
  });
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  return <LearningSections locale={locale} />;
}
