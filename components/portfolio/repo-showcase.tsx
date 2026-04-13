"use client";

import { useMemo, useState } from "react";
import { Github } from "lucide-react";
import { patternDemos, type Locale, type PatternDemoCard } from "@/data/portfolio";

const allLabelByLocale: Record<Locale, string> = {
  en: "All",
  fr: "Tous",
};

export function PatternShowcase({ locale }: { locale: Locale }) {
  const cards = patternDemos[locale];
  const [activeCategory, setActiveCategory] = useState<string>(allLabelByLocale[locale]);
  const categories = useMemo(
    () => [allLabelByLocale[locale], ...new Set(cards.map((card) => card.category))],
    [cards, locale],
  );

  const filteredCards = useMemo(
    () =>
      activeCategory === allLabelByLocale[locale]
        ? cards
        : cards.filter((card) => card.category === activeCategory),
    [activeCategory, cards, locale],
  );

  return (
    <div className="min-w-0">
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className="focus-ring rounded-full border px-4 py-2 text-sm transition"
            data-active={activeCategory === category ? "true" : "false"}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {filteredCards.map((card) => (
          <PatternCard key={card.title} card={card} />
        ))}
      </div>
    </div>
  );
}

function PatternCard({ card }: { card: PatternDemoCard }) {
  return (
    <article className="panel min-w-0 overflow-hidden rounded-[1.5rem] p-5 sm:rounded-[2rem] sm:p-6">
      <div className="flex min-w-0 items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-accent">{card.category}</p>
          <h3 className="mt-3 break-words text-[clamp(1.55rem,5vw,2rem)] font-medium tracking-[-0.04em] text-foreground">{card.title}</h3>
        </div>
        <Github className="h-5 w-5 shrink-0 text-accent" />
      </div>
      <p className="mt-4 break-words text-sm leading-7 text-muted">{card.description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {card.stack.map((item) => (
          <span key={item} className="rounded-full border border-border px-3 py-1 text-xs uppercase tracking-[0.14em] text-foreground/76">
            {item}
          </span>
        ))}
      </div>
      <div className="mt-6 grid min-w-0 gap-3">
        <div className="rounded-[1.25rem] border border-border bg-panel p-4 text-sm leading-7 text-muted [overflow-wrap:anywhere]">{card.setup}</div>
        <div className="rounded-[1.25rem] border border-border bg-panel p-4 text-sm leading-7 text-muted [overflow-wrap:anywhere]">{card.productionNotes}</div>
        <div className="rounded-[1.25rem] border border-border bg-panel p-4 text-sm leading-7 text-muted [overflow-wrap:anywhere]">{card.performanceNotes}</div>
      </div>
      <pre className="mt-6 max-w-full overflow-x-auto rounded-[1.25rem] border border-border bg-[color:color-mix(in_srgb,var(--background-elevated)_94%,#091018_6%)] p-3 text-[0.72rem] leading-6 text-foreground/86 sm:rounded-[1.5rem] sm:p-4 sm:text-xs sm:leading-7">
        <code className="block min-w-max">{card.codeSnippet}</code>
      </pre>
    </article>
  );
}
