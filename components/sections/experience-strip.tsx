import { experience } from "@/data/experience";
import { SceneReveal } from "@/motion/scene-reveal";

export function ExperienceStrip() {
  return (
    <SceneReveal
      className="container-shell section-block"
      variant="staggerCards"
      targetSelector="[data-reveal]"
      depthSelector="[data-depth]"
    >
      <p className="eyebrow" data-reveal>
        Experience
      </p>
      <h2 className="section-title mt-6 max-w-4xl" data-reveal>
        Delivery across product, platform, and operational systems.
      </h2>
      <div className="mt-12 grid gap-5">
        {experience.map((entry) => (
          <article key={entry.company} className="panel rounded-[2rem] p-6 md:p-8" data-reveal data-depth>
            <div className="grid gap-6 lg:grid-cols-[0.28fr_0.72fr]">
              <div className="space-y-3">
                {entry.period ? (
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{entry.period}</p>
                ) : null}
                <h3 className="text-2xl font-medium tracking-[-0.04em] text-white">{entry.company}</h3>
                {entry.product ? <p className="text-sm uppercase tracking-[0.14em] text-muted">{entry.product}</p> : null}
              </div>
              <div className="grid gap-6">
                {entry.summary ? <p className="max-w-3xl text-base leading-8 text-white/90">{entry.summary}</p> : null}
                {entry.highlights.length ? (
                  <div className="grid gap-3 md:grid-cols-3">
                    {entry.highlights.map((highlight) => (
                      <div key={highlight} className="rounded-3xl border border-white/8 bg-white/[0.03] p-4 text-sm leading-7 text-muted">
                        {highlight}
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          </article>
        ))}
      </div>
    </SceneReveal>
  );
}
