import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyPreviewCard } from "@/components/portfolio/page-sections";
import { caseStudies, siteCopy } from "@/data/portfolio";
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

  return buildLocaleMetadata(locale, getLocalizedPath(locale, "projects"), {
    title: siteCopy[locale].labels.projects,
    description: siteCopy[locale].home.caseStudiesIntro,
  });
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <main className="container-shell pb-24 pt-32 md:pt-36">
      <p className="eyebrow">{siteCopy[locale].labels.projectsEyebrow}</p>
      <h1 className="section-title mt-6 max-w-[12ch]">{siteCopy[locale].home.projectsTitle}</h1>
      <p className="mt-6 max-w-3xl text-base leading-8 text-muted">{siteCopy[locale].home.caseStudiesIntro}</p>
      <div className="mt-12 grid gap-5">
        {caseStudies[locale].map((study) => (
          <CaseStudyPreviewCard key={study.slug} locale={locale} study={study} />
        ))}
      </div>
    </main>
  );
}
