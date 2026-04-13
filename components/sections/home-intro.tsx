import { stackHighlights } from "@/data/site";
import { SceneReveal } from "@/motion/scene-reveal";

export function HomeIntro() {
  return (
    <SceneReveal className="container-shell section-block" variant="staggerCards" targetSelector="[data-reveal]">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="eyebrow" data-reveal>
            Positioning
          </p>
          <h2 className="section-title mt-6 max-w-xl" data-reveal>
            Product engineering with systems-level accountability.
          </h2>
        </div>
        <div>
          <div className="space-y-8">
            <p className="section-copy" data-reveal>
              I build workflow platforms, scalable product architecture, and performance-focused user experiences.
              The work spans backend boundaries, frontend quality, and delivery systems that can hold up in
              production.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {stackHighlights.map((item) => (
                <div key={item} className="panel rounded-3xl p-5" data-reveal>
                  <p className="font-medium tracking-[-0.02em] text-white">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SceneReveal>
  );
}
