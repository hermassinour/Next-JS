import { SceneReveal } from "@/motion/scene-reveal";

const layers = [
  {
    title: "Interface layer",
    description: "Admin and product surfaces designed for scan speed, state clarity, and dependable user flows.",
  },
  {
    title: "API contracts",
    description: "Backend boundaries shaped so clients, workflows, and integrations can evolve without ambiguity.",
  },
  {
    title: "Business workflows",
    description: "Domain logic kept explicit where compliance, booking state, and operations depend on consistency.",
  },
  {
    title: "Async processing",
    description: "Background execution used where integrations, documents, and long-running tasks need resilience.",
  },
  {
    title: "Data layer",
    description: "Persistence choices organized for maintainability, traceability, and performance under product load.",
  },
  {
    title: "Delivery",
    description: "Production practices centered on monitoring, deployment quality, and operational reliability.",
  },
];

export function SystemArchitecture() {
  return (
    <SceneReveal
      className="container-shell section-block"
      variant="staggerCards"
      targetSelector="[data-reveal]"
      depthSelector="[data-depth]"
    >
      <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr]">
        <div className="space-y-6 lg:sticky lg:top-28">
          <p className="eyebrow" data-reveal>
            Architecture map
          </p>
          <h2 className="section-title max-w-xl" data-reveal>
            Product systems organized around clear boundaries and operational confidence.
          </h2>
          <p className="section-copy" data-reveal>
            Frontend surfaces, API design, background processing, persistence, and delivery are handled as connected
            layers rather than isolated implementation details.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {layers.map((layer) => (
            <article key={layer.title} className="panel card-hover rounded-[2rem] p-6" data-reveal data-depth>
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-accent">Layer</p>
              <h3 className="mt-4 text-xl font-medium tracking-[-0.03em] text-white">{layer.title}</h3>
              <p className="mt-4 text-sm leading-7 text-muted">{layer.description}</p>
            </article>
          ))}
        </div>
      </div>
    </SceneReveal>
  );
}
