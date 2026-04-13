import { capabilities } from "@/data/site";
import { SceneReveal } from "@/motion/scene-reveal";

export function CapabilitiesGrid() {
  return (
    <SceneReveal
      className="container-shell section-block"
      variant="staggerCards"
      targetSelector="[data-reveal]"
      depthSelector="[data-depth]"
    >
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="lg:sticky lg:top-28">
          <p className="eyebrow" data-reveal>
            Capability matrix
          </p>
          <h2 className="section-title mt-6 max-w-xl" data-reveal>
            Cross-stack capability organized for real product delivery.
          </h2>
          <p className="section-copy mt-6" data-reveal>
            Backend systems, frontend experience, cloud delivery, and architecture choices are handled as one
            coordinated practice.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {capabilities.map((capability) => (
            <article key={capability.title} className="panel rounded-[2rem] p-6" data-reveal data-depth>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-accent">{capability.title}</p>
              <p className="mt-5 text-lg leading-tight tracking-[-0.03em] text-white">{capability.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {capability.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-xs uppercase tracking-[0.12em] text-muted"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </SceneReveal>
  );
}
