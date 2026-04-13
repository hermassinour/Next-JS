import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyDetail } from "@/components/portfolio/page-sections";
import { caseStudies } from "@/data/portfolio";
import { getLocalizedPath, isLocale } from "@/lib/locale";
import { buildLocaleMetadata } from "@/lib/seo";

export const revalidate = 86400;

export async function generateStaticParams() {
  return Object.entries(caseStudies).flatMap(([locale, studies]) => studies.map((study) => ({ locale, slug: study.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) {
    return {};
  }

  const study = caseStudies[locale].find((item) => item.slug === slug);
  if (!study) {
    return {};
  }

  return buildLocaleMetadata(locale, `${getLocalizedPath(locale, "projects")}/${slug}`, {
    title: study.title,
    description: study.valueProp,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const study = caseStudies[locale].find((item) => item.slug === slug);
  if (!study) {
    notFound();
  }

  return <CaseStudyDetail locale={locale} study={study} />;
}
