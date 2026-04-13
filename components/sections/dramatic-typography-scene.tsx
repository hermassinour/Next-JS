"use client";

import { ScrollScene } from "@/components/layout/scroll-scene";
import { useScrollSystem } from "@/hooks/use-scroll-system";

function clamp01(value: number) {
  return Math.max(0, Math.min(1, value));
}

function getTypographyState(progress: number) {
  const local = clamp01(progress);

  if (local <= 0.2) {
    const t = local / 0.2;
    return {
      opacity: t,
      y: 42 - 42 * t,
      blur: 14 - 14 * t,
    };
  }

  if (local <= 0.8) {
    return {
      opacity: 1,
      y: 0,
      blur: 0,
    };
  }

  const t = (local - 0.8) / 0.2;

  return {
    opacity: 1 - t,
    y: -22 * t,
    blur: 10 * t,
  };
}

function DramaticTypographyContent({ progress }: { progress: number }) {
  const state = getTypographyState(progress);

  return (
    <section className="dramatic-typography-shell">
      <div className="dramatic-typography-glow" aria-hidden />
      <div
        className="dramatic-typography-content"
        style={{
          opacity: state.opacity,
          transform: `translate3d(0, ${state.y}px, 0)`,
          filter: `blur(${state.blur.toFixed(2)}px)`,
        }}
      >
        <p className="dramatic-typography-kicker">Quiet systems. Clear decisions. Product confidence.</p>
        <h2 className="dramatic-typography-title">
          I build interfaces that feel calm because the architecture behind them is doing its job.
        </h2>
      </div>
    </section>
  );
}

export function DramaticTypographyScene() {
  const { isMobile } = useScrollSystem();

  if (isMobile) {
    return (
      <section className="dramatic-typography-shell dramatic-typography-shell-mobile mobile-story-section">
        <div className="dramatic-typography-glow" aria-hidden />
        <div className="dramatic-typography-content" data-mobile-reveal="true" data-in-view="true">
          <p className="dramatic-typography-kicker">Quiet systems. Clear decisions. Product confidence.</p>
          <h2 className="dramatic-typography-title">
            I build interfaces that feel calm because the architecture behind them is doing its job.
          </h2>
        </div>
      </section>
    );
  }

  return (
    <ScrollScene id="dramatic-typography" durationVH={260} className="dramatic-typography-scroll-section">
      {({ progress }) => <DramaticTypographyContent progress={progress} />}
    </ScrollScene>
  );
}
