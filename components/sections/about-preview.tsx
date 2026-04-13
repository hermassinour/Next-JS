import { ButtonLink } from "@/components/ui/button-link";
import { siteConfig } from "@/data/site";
import { SceneReveal } from "@/motion/scene-reveal";

export function AboutPreview() {
  return (
    <SceneReveal className="container-shell section-block" variant="sectionFadeScale" targetSelector="[data-reveal]">
      <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr]">
        <div className="panel rounded-[2rem] p-7 md:p-10" data-reveal>
          <p className="eyebrow">About</p>
          <h2 className="section-title mt-6 max-w-2xl">Clear architecture ownership across backend, frontend, and delivery.</h2>
          <p className="section-copy mt-6">
            {siteConfig.name} is a {siteConfig.role.toLowerCase()} based in {siteConfig.location}. His focus is
            scalable product architecture, workflow platforms, performance-focused delivery, and cross-stack
            ownership.
          </p>
        </div>
        <div className="flex h-full flex-col justify-between rounded-[2rem] border border-white/10 bg-white/[0.03] p-7" data-reveal>
          <div className="space-y-5">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-accent">What I bring</p>
            <p className="text-lg leading-8 text-white/90">
              Domain-aware backend systems, API design, product-grade UI, cloud delivery, and mentoring support where
              teams need more technical clarity.
            </p>
          </div>
          <div className="mt-8">
            <ButtonLink href="/about">Read the full profile</ButtonLink>
          </div>
        </div>
      </div>
    </SceneReveal>
  );
}
