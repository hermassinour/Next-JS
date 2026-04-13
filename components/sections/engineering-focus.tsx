import { engineeringFocus } from "@/data/site";
import { SceneReveal } from "@/motion/scene-reveal";

export function EngineeringFocus() {
  return (
    <SceneReveal className="container-shell section-block" variant="staggerGrid" targetSelector="[data-reveal]">
      <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr]">
        <div>
          <p className="eyebrow" data-reveal>
            Authority signals
          </p>
          <h2 className="section-title mt-6 max-w-xl" data-reveal>
            Decisions that keep products stable when stakes rise.
          </h2>
          <p className="section-copy mt-6" data-reveal>
            The work is centered on architecture clarity, production reliability, and delivery choices that improve
            how teams ship and maintain products.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {engineeringFocus.map((item) => (
            <article key={item} className="panel rounded-[2rem] p-6" data-reveal>
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-accent">Focus</p>
              <h3 className="mt-4 text-xl font-medium tracking-[-0.03em] text-white">{item}</h3>
            </article>
          ))}
        </div>
      </div>
    </SceneReveal>
  );
}
