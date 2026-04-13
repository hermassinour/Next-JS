import { technicalDecisions } from "@/data/site";

export function TechnicalDecisions() {
  return (
    <section className="container-shell section-block">
      <div className="panel rounded-[2rem] p-6 md:p-8">
        <p className="eyebrow">Selected technical decisions</p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {technicalDecisions.map((item) => (
            <article key={item.title} className="rounded-[1.75rem] border border-white/8 bg-white/[0.03] p-5">
              <h3 className="text-lg font-medium leading-7 tracking-[-0.03em] text-white">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-muted">{item.outcome}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
