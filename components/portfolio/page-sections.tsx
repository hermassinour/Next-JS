import Link from "next/link";
import { ArrowRight, Download, ExternalLink, Linkedin, Mail, Phone } from "lucide-react";
import { CareerTimeline } from "@/components/portfolio/career-timeline";
import { ButtonLink } from "@/components/ui/button-link";
import {
  caseStudies,
  learningHighlights,
  siteCopy,
  siteProfile,
  skillGroups,
  type CaseStudy,
  type Locale,
} from "@/data/portfolio";
import { withLocalizedRoute } from "@/lib/locale";
import { TransitionLink } from "@/motion/transition-link";

export async function HomeSections({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale];
  const studies = caseStudies[locale].slice(0, 3);
  const skills = skillGroups[locale];

  return (
    <main className="pb-24 pt-16 md:pt-18">
      <section className="container-shell pb-8 pt-4 md:pb-12">
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_22rem] xl:items-end">
          <div className="space-y-6">
            <div className="inline-flex flex-wrap items-center gap-3">
              <span className="eyebrow">{copy.home.eyebrow}</span>
              <span className="rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-xs uppercase tracking-[0.16em] text-accent">
                {copy.labels.recruiterBadge}
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="max-w-[12ch] text-[clamp(2.7rem,6.1vw,5rem)] font-medium leading-[0.92] tracking-[-0.07em] text-foreground">
                {copy.home.headline}
              </h1>
              <p className="max-w-2xl text-base leading-8 text-muted">{copy.home.supporting}</p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href={withLocalizedRoute(locale, "projects")}>{copy.home.ctaPrimary}</ButtonLink>
              <ButtonLink href={withLocalizedRoute(locale, "engineering")} variant="ghost">
                {copy.home.ctaSecondary}
              </ButtonLink>
            </div>
          </div>

          <article className="panel rounded-[2rem] p-6">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-accent">{copy.labels.availability}</p>
            <p className="mt-4 text-lg font-medium leading-8 text-foreground">{copy.positioning}</p>
            <p className="mt-4 text-sm leading-7 text-muted">{copy.availability}</p>
            <div className="mt-6 grid gap-3">
              {copy.home.stats.map((stat) => (
                <div key={stat.label} className="rounded-[1.3rem] border border-border bg-panel px-4 py-3">
                  <p className="text-xl font-medium tracking-[-0.04em] text-foreground">{stat.value}</p>
                  <p className="mt-1 text-sm text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="container-shell py-14 md:py-18">
        <p className="eyebrow">{copy.labels.skillsEyebrow}</p>
        <h2 className="mt-6 max-w-3xl text-4xl font-medium tracking-[-0.05em] text-foreground md:text-5xl">
          {copy.home.skillsTitle}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-8 text-muted">{copy.home.skillsIntro}</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {skills.map((group) => (
            <article key={group.title} className="panel rounded-[2rem] p-6">
              <p className="text-lg font-medium text-foreground">{group.title}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="rounded-full border border-border px-3 py-1 text-xs uppercase tracking-[0.14em] text-foreground/74">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container-shell py-14 md:py-18">
        <p className="eyebrow">{copy.labels.projectsEyebrow}</p>
        <div className="mt-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="max-w-3xl text-4xl font-medium tracking-[-0.05em] text-foreground md:text-5xl">
              {copy.home.projectsTitle}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-muted">{copy.home.caseStudiesIntro}</p>
          </div>
          <ButtonLink href={withLocalizedRoute(locale, "projects")} variant="ghost">
            {copy.home.caseStudiesCta}
          </ButtonLink>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {studies.map((study) => (
            <CaseStudyPreviewCard key={study.slug} locale={locale} study={study} />
          ))}
        </div>
      </section>

      <section className="container-shell py-14 md:py-18">
        <p className="eyebrow">{copy.labels.blogEyebrow}</p>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {learningHighlights[locale].map((item) => (
            <article key={item.title} className="panel rounded-[2rem] p-6">
              <h3 className="text-lg font-medium text-foreground">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="container-shell pb-20">
        <RecruiterCta locale={locale} />
      </section>
    </main>
  );
}

export function CaseStudyPreviewCard({ locale, study }: { locale: Locale; study: CaseStudy }) {
  const label = locale === "fr" ? "Voir le projet" : "View project";

  return (
    <article className="panel rounded-[2rem] p-6 md:p-7">
      <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-accent">{study.category}</p>
      <h3 className="mt-4 text-[clamp(1.5rem,4vw,1.9rem)] font-medium tracking-[-0.04em] text-foreground">{study.title}</h3>
      <p className="mt-3 text-sm text-muted">{study.period}</p>
      <p className="mt-4 text-sm leading-7 text-foreground/82">{study.valueProp}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {study.stack.map((item) => (
          <span key={item} className="rounded-full border border-border px-3 py-1 text-xs uppercase tracking-[0.14em] text-foreground/74">
            {item}
          </span>
        ))}
      </div>
      <TransitionLink
        href={`${withLocalizedRoute(locale, "projects")}/${study.slug}`}
        className="focus-ring mt-8 inline-flex items-center gap-2 text-sm uppercase tracking-[0.16em] text-accent"
      >
        {label}
        <ArrowRight className="h-4 w-4" />
      </TransitionLink>
    </article>
  );
}

export function RecruiterCta({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale];

  return (
    <article className="panel rounded-[2rem] p-6 sm:p-8 md:p-10">
      <div className="grid gap-8 xl:grid-cols-[1fr_auto] xl:items-end">
        <div>
          <p className="eyebrow">{copy.labels.contactEyebrow}</p>
          <h2 className="mt-6 max-w-3xl text-[clamp(2rem,6vw,3rem)] font-medium tracking-[-0.05em] text-foreground">
            {copy.home.recruiterTitle}
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-muted">{copy.home.recruiterText}</p>
          <p className="mt-4 text-sm leading-7 text-foreground/72">{copy.home.recruiterMeta}</p>
        </div>

        <div className="grid gap-3">
          <a href={siteProfile.socialLinks.email} className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-[1rem] border border-accent/40 bg-[linear-gradient(135deg,#2aa98d,#7df9d0)] px-5 text-sm font-semibold text-[#08110f] sm:rounded-full">
            <Mail className="h-4 w-4" />
            {copy.home.recruiterCtas.hire}
          </a>
          <a href={siteProfile.cvPaths[locale]} className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-[1rem] border border-border bg-panel px-5 text-sm text-foreground sm:rounded-full">
            <Download className="h-4 w-4" />
            {copy.home.recruiterCtas.download}
          </a>
        </div>
      </div>
    </article>
  );
}

export function CaseStudyDetail({ locale, study }: { locale: Locale; study: CaseStudy }) {
  const isFrench = locale === "fr";

  return (
    <main className="container-shell pb-24 pt-32 md:pt-36">
      <TransitionLink href={withLocalizedRoute(locale, "projects")} className="focus-ring inline-flex items-center gap-2 text-sm uppercase tracking-[0.16em] text-muted hover:text-foreground">
        <ArrowRight className="h-4 w-4 rotate-180" />
        {isFrench ? "Retour aux projets" : "Back to projects"}
      </TransitionLink>

      <section className="mt-10">
        <p className="eyebrow">{study.category}</p>
        <h1 className="section-title mt-6 max-w-[13ch]">{study.title}</h1>
        <p className="mt-4 text-sm text-muted">{study.period}</p>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-foreground/90 sm:text-xl">{study.valueProp}</p>
        <p className="mt-4 max-w-3xl text-base leading-8 text-muted">{study.summary}</p>
      </section>

      <section className="mt-14 grid gap-5 lg:grid-cols-2">
        <InfoPanel title={isFrench ? "Probleme" : "Problem"} body={study.problem} />
        <InfoPanel title={isFrench ? "Approche" : "Approach"} body={study.approach} />
      </section>

      <section className="mt-14">
        <ListPanel title={isFrench ? "Impact" : "Impact"} items={study.impact} />
      </section>

      <section className="mt-14">
        <ListPanel title={isFrench ? "Technologies" : "Technologies"} items={study.stack} />
      </section>
    </main>
  );
}

function InfoPanel({ title, body }: { title: string; body: string }) {
  return (
    <article className="panel rounded-[2rem] p-6 md:p-8">
      <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-accent">{title}</p>
      <p className="mt-4 text-sm leading-7 text-foreground/84">{body}</p>
    </article>
  );
}

function ListPanel({ title, items }: { title: string; items: string[] }) {
  return (
    <article className="panel rounded-[2rem] p-6 md:p-8">
      <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-accent">{title}</p>
      <div className="mt-5 grid gap-4">
        {items.map((item) => (
          <div key={item} className="rounded-[1.4rem] border border-border bg-panel p-4 text-sm leading-7 text-foreground/82">
            {item}
          </div>
        ))}
      </div>
    </article>
  );
}

export function EngineeringSections({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale];
  const groups = skillGroups[locale];

  return (
    <main className="container-shell pb-24 pt-32 md:pt-36">
      <p className="eyebrow">{copy.labels.engineeringEyebrow}</p>
      <h1 className="section-title mt-6 max-w-[13ch]">{copy.home.engineeringTitle}</h1>
      <p className="mt-6 max-w-3xl text-base leading-8 text-muted">{copy.home.engineeringIntro}</p>
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {groups.map((group) => (
          <article key={group.title} className="panel rounded-[2rem] p-6 md:p-8">
            <h2 className="text-xl font-medium tracking-[-0.03em] text-foreground">{group.title}</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span key={item} className="rounded-full border border-border px-3 py-1 text-xs uppercase tracking-[0.14em] text-foreground/74">
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

export function ContactSections({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale];
  const isFrench = locale === "fr";

  return (
    <main className="container-shell pb-24 pt-32 md:pt-36">
      <p className="eyebrow">{copy.labels.contactEyebrow}</p>
      <h1 className="section-title mt-6 max-w-[13ch]">
        {isFrench ? "Parlons d'une opportunite de developpeur junior." : "Let's talk about a junior developer opportunity."}
      </h1>
      <p className="mt-6 max-w-3xl text-base leading-8 text-muted">{copy.contactPositioning}</p>

      <div className="mt-12 grid gap-5 xl:grid-cols-[0.56fr_0.44fr]">
        <article className="panel rounded-[2rem] p-6 md:p-8">
          <h2 className="text-2xl font-medium tracking-[-0.04em] text-foreground">{copy.home.recruiterTitle}</h2>
          <p className="mt-4 text-base leading-8 text-muted">{copy.home.recruiterText}</p>
          <p className="mt-4 text-sm leading-7 text-foreground/72">{copy.home.recruiterMeta}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={siteProfile.socialLinks.email} className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-[1rem] border border-accent/40 bg-[linear-gradient(135deg,#2aa98d,#7df9d0)] px-5 text-sm font-semibold text-[#08110f] sm:rounded-full">
              <Mail className="h-4 w-4" />
              {copy.home.recruiterCtas.hire}
            </a>
            <a href={siteProfile.cvPaths[locale]} className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-[1rem] border border-border bg-panel px-5 text-sm text-foreground sm:rounded-full">
              <Download className="h-4 w-4" />
              {copy.home.recruiterCtas.download}
            </a>
          </div>
        </article>

        <article className="panel rounded-[2rem] p-6 md:p-8">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-accent">
            {isFrench ? "Liens directs" : "Direct contact"}
          </p>
          <div className="mt-6 grid gap-4">
            <a href={siteProfile.socialLinks.email} className="focus-ring inline-flex items-center justify-between gap-3 rounded-[1.5rem] border border-border bg-panel px-4 py-4 text-foreground sm:px-5">
              <span className="min-w-0 break-all sm:break-normal">{siteProfile.email}</span>
              <Mail className="h-4 w-4" />
            </a>
            <a href={`tel:${siteProfile.phone.replace(/\s+/g, "")}`} className="focus-ring inline-flex items-center justify-between gap-3 rounded-[1.5rem] border border-border bg-panel px-4 py-4 text-foreground sm:px-5">
              {siteProfile.phone}
              <Phone className="h-4 w-4" />
            </a>
            <Link href={siteProfile.socialLinks.linkedin} target="_blank" className="focus-ring inline-flex items-center justify-between gap-3 rounded-[1.5rem] border border-border bg-panel px-4 py-4 text-foreground sm:px-5">
              LinkedIn
              <Linkedin className="h-4 w-4" />
            </Link>
          </div>
        </article>
      </div>
    </main>
  );
}

export function AboutSections({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale];
  const isFrench = locale === "fr";

  return (
    <main className="container-shell pb-24 pt-32 md:pt-36">
      <p className="eyebrow">{copy.labels.about}</p>
      <div className="mt-6 grid gap-6 xl:grid-cols-[0.68fr_0.32fr] xl:items-start">
        <div>
          <h1 className="section-title max-w-[13ch]">
            {isFrench ? "Une presentation claire de mon profil et de mon parcours." : "A clear introduction to my profile and journey."}
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-muted">{copy.shortBio}</p>
        </div>
        <article className="panel rounded-[2rem] p-6">
          <div className="flex h-24 w-24 items-center justify-center rounded-full border border-border bg-panel text-2xl font-medium tracking-[0.12em] text-accent">
            NH
          </div>
          <p className="mt-6 text-lg font-medium text-foreground">{siteProfile.name}</p>
          <p className="mt-2 text-sm text-muted">{copy.role}</p>
          <p className="mt-4 text-sm leading-7 text-foreground/76">{siteProfile.location}</p>
        </article>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <article className="panel rounded-[2rem] p-6 md:p-8">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-accent">{isFrench ? "Positionnement" : "Positioning"}</p>
          <p className="mt-4 text-base leading-8 text-foreground/84">{copy.positioning}</p>
        </article>
        <article className="panel rounded-[2rem] p-6 md:p-8">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-accent">{isFrench ? "Disponibilite" : "Availability"}</p>
          <p className="mt-4 text-base leading-8 text-foreground/84">{copy.availability}</p>
        </article>
        <article className="panel rounded-[2rem] p-6 md:p-8">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-accent">{isFrench ? "Langues" : "Languages"}</p>
          <p className="mt-4 text-base leading-8 text-foreground/84">
            {isFrench ? "Francais courant, anglais intermediaire (B1)." : "French fluent, English intermediate (B1)."}
          </p>
        </article>
      </div>

      <CareerTimeline locale={locale} />

      <section className="section-block pt-0">
        <p className="eyebrow">{isFrench ? "Approche" : "Approach"}</p>
        <h2 className="mt-6 max-w-3xl text-4xl font-medium tracking-[-0.05em] text-foreground md:text-5xl">
          {copy.home.philosophyTitle}
        </h2>
        <p className="mt-5 max-w-3xl text-base leading-8 text-muted">{copy.home.philosophyIntro}</p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {copy.home.philosophyPoints.map((item) => (
            <article key={item} className="panel rounded-[2rem] p-6">
              <p className="text-sm leading-8 text-foreground/84">{item}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export function LearningSections({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale];

  return (
    <main className="container-shell pb-24 pt-32 md:pt-36">
      <p className="eyebrow">{copy.labels.blogEyebrow}</p>
      <h1 className="section-title mt-6 max-w-[13ch]">{copy.home.blogTitle}</h1>
      <p className="mt-6 max-w-3xl text-base leading-8 text-muted">{copy.home.blogIntro}</p>
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {learningHighlights[locale].map((item) => (
          <article key={item.title} className="panel rounded-[2rem] p-6 md:p-8">
            <h2 className="text-xl font-medium tracking-[-0.03em] text-foreground">{item.title}</h2>
            <p className="mt-4 text-sm leading-7 text-muted">{item.detail}</p>
          </article>
        ))}
      </div>
    </main>
  );
}

export function BlogIntro({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale];

  return (
    <div>
      <p className="eyebrow">{copy.labels.blogEyebrow}</p>
      <h1 className="section-title mt-6 max-w-[13ch]">{copy.home.blogTitle}</h1>
      <p className="mt-6 max-w-3xl text-base leading-8 text-muted">{copy.home.blogIntro}</p>
    </div>
  );
}

export function BlogSidebarCard({ locale }: { locale: Locale }) {
  return (
    <article className="panel rounded-[2rem] p-6 lg:sticky lg:top-24">
      <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-accent">
        {locale === "fr" ? "Profil" : "Profile"}
      </p>
      <p className="mt-4 text-sm leading-7 text-muted">{siteCopy[locale].contactPositioning}</p>
      <Link href={siteProfile.socialLinks.linkedin} target="_blank" className="focus-ring mt-6 inline-flex items-center gap-2 text-sm uppercase tracking-[0.16em] text-accent">
        LinkedIn
        <ExternalLink className="h-4 w-4" />
      </Link>
    </article>
  );
}

export function BlogPostActions({ locale }: { locale: Locale }) {
  return (
    <div className="flex flex-wrap gap-3">
      <ButtonLink href={withLocalizedRoute(locale, "blog")} variant="ghost">
        {locale === "fr" ? "Retour aux formations" : "Back to learning"}
      </ButtonLink>
      <ButtonLink href={withLocalizedRoute(locale, "contact")}>{siteCopy[locale].labels.contact}</ButtonLink>
    </div>
  );
}
