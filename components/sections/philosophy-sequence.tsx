"use client";

import { ButtonLink } from "@/components/ui/button-link";
import { ScrollScene } from "@/components/layout/scroll-scene";
import { useScrollSystem } from "@/hooks/use-scroll-system";
import { philosophyStatements } from "@/data/site";

const previewStatements = philosophyStatements.slice(0, 3);
const chapterLayouts = [
  {
    shellClassName: "is-left",
    visualClassName: "is-emerald",
    constellationClassName: "is-triad",
  },
  {
    shellClassName: "is-center",
    visualClassName: "is-blue",
    constellationClassName: "is-bridge",
  },
  {
    shellClassName: "is-right",
    visualClassName: "is-amber",
    constellationClassName: "is-orbit",
  },
] as const;

function clamp01(value: number) {
  return Math.max(0, Math.min(1, value));
}

function getSceneWindow(progress: number, index: number, total: number) {
  const segment = 1 / total;
  const local = clamp01((progress - index * segment) / segment);

  if (local <= 0 || local >= 1) {
    return { opacity: 0, y: 38, blur: 14, visualOpacity: 0 };
  }

  if (local <= 0.2) {
    const t = local / 0.2;
    return {
      opacity: t,
      y: 38 - 38 * t,
      blur: 14 - 14 * t,
      visualOpacity: t * 0.92,
    };
  }

  if (local <= 0.8) {
    return { opacity: 1, y: 0, blur: 0, visualOpacity: 0.92 };
  }

  const t = (local - 0.8) / 0.2;
  return {
    opacity: 1 - t,
    y: -18 * t,
    blur: t * 10,
    visualOpacity: 0.92 - t * 0.92,
  };
}

function getActiveIndex(progress: number, total: number) {
  const segment = 1 / total;

  for (let index = 0; index < total; index += 1) {
    const local = clamp01((progress - index * segment) / segment);

    if (local >= 0.2 && local <= 0.8) {
      return index;
    }
  }

  return Math.min(total - 1, Math.floor(progress * total));
}

function PhilosophyConceptVisual({ index, opacity }: { index: number; opacity: number }) {
  return (
    <div className={`philosophy-visual ${chapterLayouts[index]?.constellationClassName ?? ""}`} style={{ opacity }} aria-hidden>
      <span className={`philosophy-visual-node philosophy-visual-node-a philosophy-visual-node-${index}`} />
      <span className={`philosophy-visual-node philosophy-visual-node-b philosophy-visual-node-${index}`} />
      <span className={`philosophy-visual-node philosophy-visual-node-c philosophy-visual-node-${index}`} />
      <span className="philosophy-visual-line philosophy-visual-line-a" />
      <span className="philosophy-visual-line philosophy-visual-line-b" />
    </div>
  );
}

function PhilosophyContent({ progress }: { progress: number }) {
  const activeIndex = getActiveIndex(progress, previewStatements.length);

  return (
    <section
      className="container-shell philosophy-preview-shell"
      style={{ ["--philosophy-preview-progress" as string]: ((activeIndex + 1) / previewStatements.length).toFixed(4) }}
    >
      <div className="philosophy-preview-intro">
        <p className="eyebrow">Philosophy preview</p>
        <h2 className="section-title max-w-3xl">A calm engineering philosophy, told at product pace.</h2>
      </div>

      <div className="philosophy-preview-stage">
        <div className="philosophy-preview-progress" aria-hidden>
          <span className="philosophy-progress-index">
            Principle 0{activeIndex + 1} / 0{previewStatements.length}
          </span>
          <div className="philosophy-preview-progress-line">
            <span style={{ transform: `scaleX(${(activeIndex + 1) / previewStatements.length})` }} />
          </div>
        </div>

        <div className="philosophy-preview-panels">
          {previewStatements.map((statement, index) => {
            const state = getSceneWindow(progress, index, previewStatements.length);
            const chapter = chapterLayouts[index] ?? chapterLayouts[0];

            return (
              <article
                key={statement.title}
                className={`philosophy-preview-panel ${chapter.shellClassName}`}
                style={{
                  opacity: state.opacity,
                  transform: `translate3d(${(index - activeIndex) * 3}%, ${state.y}px, 0)`,
                  filter: `blur(${state.blur.toFixed(2)}px)`,
                }}
              >
                <div className="philosophy-preview-panel-grid">
                  <div className="space-y-5">
                    <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-accent">Principle 0{index + 1}</p>
                    <h3 className="max-w-[16ch] text-[clamp(2rem,4vw,3.8rem)] leading-[0.98] tracking-[-0.06em] text-white">
                      {statement.title}
                    </h3>
                    <p className="max-w-2xl text-[1.02rem] leading-8 text-white/82">{statement.description}</p>
                  </div>

                  <div className={`philosophy-preview-visual-panel panel rounded-[2rem] p-6 ${chapter.visualClassName}`}>
                    <PhilosophyConceptVisual index={index} opacity={state.visualOpacity} />
                    <p className="font-mono text-[0.66rem] uppercase tracking-[0.2em] text-accent">{statement.cardLabel}</p>
                    <p className="mt-4 text-2xl tracking-[-0.04em] text-white">{statement.cardValue}</p>
                    <p className="mt-4 max-w-sm text-sm leading-7 text-white/72">{statement.note}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="philosophy-preview-cta">
        <ButtonLink href="/projects">Explore project breakdowns</ButtonLink>
      </div>
    </section>
  );
}

export function PhilosophySequence() {
  const { isMobile } = useScrollSystem();

  if (isMobile) {
    return (
      <section id="philosophy" className="container-shell section-block philosophy-mobile-section mobile-story-section">
        <div className="space-y-4">
          <p className="eyebrow">Philosophy</p>
          <h2 className="section-title max-w-3xl">A calm engineering philosophy, told at product pace.</h2>
          <p className="section-copy max-w-[32rem]">
            Each principle is meant to read cleanly on a phone: clear title, short context, and a small systems visual instead of a swapping scene.
          </p>
        </div>

        <div className="mt-10 grid gap-5">
          {previewStatements.map((statement, index) => {
            const chapter = chapterLayouts[index] ?? chapterLayouts[0];

            return (
              <article key={statement.title} className="philosophy-mobile-card panel" data-mobile-reveal="true">
                <div className="space-y-3">
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-accent">Principle 0{index + 1}</p>
                  <h3 className="text-[clamp(1.8rem,7vw,2.5rem)] leading-[1.02] tracking-[-0.05em] text-white">{statement.title}</h3>
                  <p className="max-w-[32rem] text-[0.98rem] leading-7 text-white/78">{statement.description}</p>
                </div>

                <div className={`philosophy-preview-visual-panel philosophy-mobile-visual-panel ${chapter.visualClassName}`}>
                  <PhilosophyConceptVisual index={index} opacity={0.92} />
                  <p className="font-mono text-[0.66rem] uppercase tracking-[0.2em] text-accent">{statement.cardLabel}</p>
                  <p className="mt-4 text-xl tracking-[-0.04em] text-white">{statement.cardValue}</p>
                  <p className="mt-3 text-sm leading-7 text-white/72">{statement.note}</p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8">
          <ButtonLink href="/projects">Explore project breakdowns</ButtonLink>
        </div>
      </section>
    );
  }

  return (
    <ScrollScene id="philosophy-preview" durationVH={960} className="philosophy-preview-scroll-section">
      {({ progress }) => <PhilosophyContent progress={progress} />}
    </ScrollScene>
  );
}
