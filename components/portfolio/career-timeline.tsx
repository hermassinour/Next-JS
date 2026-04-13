import { careerTimeline, type Locale } from "@/data/portfolio";

export function CareerTimeline({ locale }: { locale: Locale }) {
  const items = careerTimeline[locale];
  const isFrench = locale === "fr";

  return (
    <section className="section-block pt-0">
      <p className="eyebrow">{isFrench ? "Parcours" : "Journey"}</p>
      <h2 className="mt-6 max-w-3xl text-4xl font-medium tracking-[-0.05em] text-foreground md:text-5xl">
        {isFrench ? "Formation, experience et progression." : "Education, experience, and progress."}
      </h2>
      <div className="mt-10 grid gap-5">
        {items.map((item) => (
          <article key={`${item.title}-${item.period}`} className="panel rounded-[2rem] p-6 md:p-8">
            <div className="grid gap-4 lg:grid-cols-[0.24fr_0.76fr]">
              <div>
                <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-accent">{item.period}</p>
                <h3 className="mt-3 text-xl font-medium tracking-[-0.03em] text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm text-muted">{item.place}</p>
              </div>
              <div>
                <p className="text-sm leading-7 text-foreground/84">{item.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-border px-3 py-1 text-xs uppercase tracking-[0.14em] text-foreground/72">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
