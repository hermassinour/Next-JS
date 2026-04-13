import { experience } from "@/data/experience";
import { SceneReveal } from "@/motion/scene-reveal";

export function AboutTimeline() {
  return (
    <SceneReveal className="container-shell section-block" variant="staggerCards" targetSelector="[data-reveal]">
      <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
        <div className="space-y-6 lg:sticky lg:top-28">
          <p className="eyebrow" data-reveal>
            About timeline
          </p>
          <h2 className="section-title max-w-3xl" data-reveal>
            The portfolio story moves through product systems, platform work, and operational reliability.
          </h2>
          <p className="section-copy max-w-xl" data-reveal>
            Each environment added a different layer of engineering judgment, from workflow complexity and booking
            reliability to internal platform maintainability.
          </p>
        </div>

        <div className="grid gap-5">
          {experience.map((entry) => (
            <article key={`${entry.company}-${entry.period}`} className="about-timeline-card panel" data-reveal>
              <div className="grid gap-5 md:grid-cols-[0.3fr_0.7fr]">
                <div className="space-y-3">
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-accent">{entry.period}</p>
                  <h3 className="text-2xl tracking-[-0.04em] text-white">{entry.company}</h3>
                  <p className="text-sm uppercase tracking-[0.14em] text-muted">{entry.product}</p>
                </div>
                <div className="space-y-5">
                  <p className="text-base leading-8 text-white/86">{entry.summary}</p>
                  <div className="flex flex-wrap gap-2">
                    {entry.highlights.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-[0.68rem] uppercase tracking-[0.14em] text-white/78"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </SceneReveal>
  );
}
