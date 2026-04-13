"use client";

import { useMemo, useState } from "react";
import { ArrowRight, CalendarDays, Clock3, RefreshCw } from "lucide-react";
import type { BlogPostMeta } from "@/lib/blog";
import type { Locale } from "@/data/portfolio";
import { TransitionLink } from "@/motion/transition-link";
import { withLocalizedRoute } from "@/lib/locale";

export function BlogFilter({ locale, posts }: { locale: Locale; posts: BlogPostMeta[] }) {
  const allLabel = locale === "fr" ? "Tous" : "All";
  const [activeTag, setActiveTag] = useState<string>(allLabel);
  const startHereOrder = [
    "from-request-to-completion-how-real-systems-execute-work",
    "designing-reliable-workflow-systems-in-production",
    "why-distributed-systems-fail-and-how-to-design-around-it",
  ];

  const tags = useMemo(() => [allLabel, ...new Set(posts.flatMap((post) => post.tags))], [allLabel, posts]);
  const filteredPosts = useMemo(
    () => (activeTag === allLabel ? posts : posts.filter((post) => post.tags.includes(activeTag))),
    [activeTag, allLabel, posts],
  );
  const featuredPosts = useMemo(() => filteredPosts.filter((post) => post.isFlagship), [filteredPosts]);
  const remainingPosts = useMemo(() => filteredPosts.filter((post) => !post.isFlagship), [filteredPosts]);
  const startHerePosts = useMemo(
    () =>
      startHereOrder
        .map((slug) => posts.find((post) => post.slug === slug))
        .filter((post): post is BlogPostMeta => Boolean(post)),
    [posts],
  );

  return (
    <div className="mt-12">
      {startHerePosts.length > 0 ? (
        <section className="panel rounded-[2rem] p-6 md:p-8">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-accent">
            {locale === "fr" ? "Commencer ici" : "New here? Start with:"}
          </p>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {startHerePosts.map((post) => (
              <TransitionLink
                key={post.slug}
                href={`${withLocalizedRoute(locale, "blog")}/${post.slug}`}
                className="rounded-[1.5rem] border border-border/80 bg-background/35 p-5 transition hover:border-accent/40 hover:bg-background/55"
              >
                <p className="text-base font-medium tracking-[-0.03em] text-foreground">{post.title}</p>
                <p className="mt-3 text-sm leading-7 text-muted">{post.takeaway}</p>
              </TransitionLink>
            ))}
          </div>
        </section>
      ) : null}

      <div className="mt-10 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setActiveTag(tag)}
            className="focus-ring rounded-full border px-4 py-2 text-sm transition"
            data-active={activeTag === tag ? "true" : "false"}
          >
            {tag}
          </button>
        ))}
      </div>

      {featuredPosts.length > 0 ? (
        <section className="mt-14">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-accent">
                {locale === "fr" ? "Articles phares" : "Flagship Articles"}
              </p>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">
                {locale === "fr"
                  ? "Les trois articles à lire en premier pour comprendre la profondeur technique et la pensée système."
                  : "The three pieces that best show systems thinking, production judgment, and full-stack engineering depth."}
              </p>
            </div>
          </div>
          <div className="mt-8 grid gap-6 xl:grid-cols-2">
            {featuredPosts.map((post, index) => (
              <TransitionLink
                key={post.slug}
                href={`${withLocalizedRoute(locale, "blog")}/${post.slug}`}
                className={`panel rounded-[2rem] border border-accent/25 bg-[linear-gradient(180deg,rgba(125,249,208,0.10),rgba(255,255,255,0.03))] p-7 transition-transform duration-300 hover:-translate-y-1 md:p-9 ${index === 0 ? "xl:col-span-2" : ""}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-accent">
                    {locale === "fr" ? "Phare" : "Flagship"}
                  </span>
                  <span className="rounded-full border border-border px-3 py-1 text-xs uppercase tracking-[0.14em] text-foreground/76">
                    {post.readingLevel}
                  </span>
                </div>
                <h2 className="mt-6 max-w-4xl text-3xl font-medium tracking-[-0.04em] text-foreground md:text-4xl">
                  {post.title}
                </h2>
                <p className="mt-5 max-w-4xl text-base leading-8 text-muted">{post.description}</p>
                <p className="mt-6 border-l-2 border-accent/40 pl-4 text-sm leading-7 text-foreground/82">{post.takeaway}</p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-border px-3 py-1 text-xs uppercase tracking-[0.14em] text-foreground/76">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted">
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays className="h-4 w-4" />
                    {locale === "fr" ? "Publié" : "Published"} {post.publishedAt}
                  </span>
                  {post.lastUpdatedAt ? (
                    <span className="inline-flex items-center gap-2">
                      <RefreshCw className="h-4 w-4" />
                      {locale === "fr" ? "Mis à jour" : "Updated"} {post.lastUpdatedAt}
                    </span>
                  ) : null}
                  <span className="inline-flex items-center gap-2">
                    <Clock3 className="h-4 w-4" />
                    {post.readingTime}
                  </span>
                </div>
              </TransitionLink>
            ))}
          </div>
        </section>
      ) : null}

      <section className="mt-16">
        <div>
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-accent">
            {locale === "fr" ? "Tous les articles" : "All Articles"}
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">
            {locale === "fr"
              ? "Des notes techniques orientées production, classées pour être parcourues rapidement."
              : "Production-focused notes designed to be scanned quickly by recruiters, engineers, and hiring teams."}
          </p>
        </div>
        <div className="mt-8 grid gap-6">
          {remainingPosts.map((post) => (
            <TransitionLink key={post.slug} href={`${withLocalizedRoute(locale, "blog")}/${post.slug}`} className="panel rounded-[2rem] p-7 transition-transform duration-300 hover:-translate-y-1 md:p-8">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full border border-border px-3 py-1 text-xs uppercase tracking-[0.14em] text-foreground/76">
                      {post.readingLevel}
                    </span>
                  </div>
                  <h2 className="mt-5 text-3xl font-medium tracking-[-0.04em] text-foreground">{post.title}</h2>
                  <p className="mt-5 max-w-3xl text-sm leading-7 text-muted">{post.description}</p>
                  <p className="mt-5 border-l-2 border-border pl-4 text-sm leading-7 text-foreground/82">{post.takeaway}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-border px-3 py-1 text-xs uppercase tracking-[0.14em] text-foreground/76">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="grid gap-3 text-sm text-muted lg:min-w-56">
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays className="h-4 w-4" />
                    {locale === "fr" ? "Publié" : "Published"} {post.publishedAt}
                  </span>
                  {post.lastUpdatedAt ? (
                    <span className="inline-flex items-center gap-2">
                      <RefreshCw className="h-4 w-4" />
                      {locale === "fr" ? "Mis à jour" : "Updated"} {post.lastUpdatedAt}
                    </span>
                  ) : null}
                  <span className="inline-flex items-center gap-2">
                    <Clock3 className="h-4 w-4" />
                    {post.readingTime}
                  </span>
                  <span className="inline-flex items-center gap-2 text-accent">
                    {locale === "fr" ? "Lire l’article" : "Read article"}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </TransitionLink>
          ))}
        </div>
      </section>
    </div>
  );
}
