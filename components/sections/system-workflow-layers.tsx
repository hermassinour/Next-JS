"use client";

import { useEffect, useState } from "react";
import { ScrollScene } from "@/components/layout/scroll-scene";

const layers = [
  {
    title: "Scheduling engine",
    detail: "Operational state coordinated where timing, assignment logic, and user-facing clarity need to stay in sync.",
  },
  {
    title: "Async processing",
    detail: "Jobs and background handlers absorb latency-sensitive work so the product stays responsive under integration pressure.",
  },
  {
    title: "API boundary",
    detail: "Contracts keep frontend steps, admin tooling, and external systems aligned without leaking workflow ambiguity.",
  },
  {
    title: "Data persistence",
    detail: "State is modeled for traceability, operational visibility, and clean recovery when workflows stretch across systems.",
  },
  {
    title: "Delivery pipeline",
    detail: "Deployment, monitoring, and release confidence are treated as part of product architecture, not cleanup after implementation.",
  },
];

const thresholds = [0.1, 0.3, 0.5, 0.7, 0.9];

function clamp01(value: number) {
  return Math.max(0, Math.min(1, value));
}

function getLayerState(progress: number, threshold: number) {
  const enterStart = Math.max(threshold - 0.12, 0);
  const enterEnd = threshold;
  const holdEnd = Math.min(threshold + 0.12, 1);
  const fadeEnd = Math.min(threshold + 0.2, 1);

  if (progress <= enterStart) {
    return { opacity: 0.28, scale: 0.8, glow: 0, textOpacity: 0.44 };
  }
  if (progress <= enterEnd) {
    const t = clamp01((progress - enterStart) / Math.max(enterEnd - enterStart, 0.001));
    return {
      opacity: 0.28 + t * 0.72,
      scale: 0.8 + t * 0.2,
      glow: t,
      textOpacity: 0.44 + t * 0.56,
    };
  }
  if (progress <= holdEnd) {
    return { opacity: 1, scale: 1, glow: 1, textOpacity: 1 };
  }
  if (progress <= fadeEnd) {
    const t = clamp01((progress - holdEnd) / Math.max(fadeEnd - holdEnd, 0.001));
    return {
      opacity: 1 - t * 0.18,
      scale: 1 - t * 0.04,
      glow: 1 - t * 0.4,
      textOpacity: 1 - t * 0.22,
    };
  }

  return { opacity: 0.82, scale: 0.96, glow: 0.6, textOpacity: 0.78 };
}

function WorkflowContent({ progress }: { progress: number }) {
  const [pulseTick, setPulseTick] = useState(0);
  const [isPulsing, setIsPulsing] = useState(false);
  const introOpacity =
    progress < 0.15 ? 0.45 + (progress / 0.15) * 0.55 : progress < 0.55 ? 1 : Math.max(0.85, 1 - clamp01((progress - 0.55) / 0.18) * 0.15);
  const introY = progress < 0.15 ? 18 - (progress / 0.15) * 18 : 0;
  const lineProgress = clamp01((progress - 0.06) / 0.88);
  const activeIndex = thresholds.reduce((best, threshold, index) => (progress >= threshold ? index : best), 0);
  const overviewOpacity = progress < 0.82 ? 0 : clamp01((progress - 0.82) / 0.08);
  const overviewHold = progress > 0.88 ? clamp01((progress - 0.88) / 0.12) : 0;
  const pulseTravel = clamp01((progress - 0.1) / 0.76);
  const cameraScale = 1 - overviewHold * 0.04;

  useEffect(() => {
    if (!isPulsing) {
      return;
    }

    const timeout = window.setTimeout(() => setIsPulsing(false), 900);
    return () => window.clearTimeout(timeout);
  }, [isPulsing]);

  const triggerPulse = () => {
    setPulseTick((value) => value + 1);
    setIsPulsing(true);
    window.dispatchEvent(new CustomEvent("portfolio:cursor-pulse"));
  };

  return (
    <section
      className="container-shell workflow-shell"
      data-pulsing={isPulsing ? "true" : "false"}
      style={{ ["--workflow-overview-hold" as string]: overviewHold.toFixed(3) }}
      onClick={triggerPulse}
    >
      <div className="workflow-stage-grid">
        <div className="workflow-intro-column" style={{ opacity: introOpacity, transform: `translate3d(0, ${introY}px, 0)` }}>
          <p className="eyebrow">Signature architecture moment</p>
          <h2 className="section-title mt-6 max-w-xl">
            Architecture is movement, not diagrams.
          </h2>
          <p className="section-copy mt-6 max-w-lg text-white/84">
            Scheduling, background execution, contracts, persistence, and delivery each become visible as their own
            architectural responsibility.
          </p>
          <div className="workflow-intro-meter" aria-hidden>
            <span className="workflow-progress-index">
              Layer {String(activeIndex + 1).padStart(2, "0")} / {String(layers.length).padStart(2, "0")}
            </span>
            <div className="workflow-progress-bar">
              <span style={{ transform: `scaleX(${(activeIndex + 1) / layers.length})` }} />
            </div>
          </div>
        </div>

        <div className="workflow-pipeline-column">
          <div className="workflow-focus-glow" aria-hidden />
          <div className="workflow-pipeline-line" aria-hidden>
            <span style={{ transform: `scaleX(${lineProgress})` }} />
            <i className="workflow-pipeline-pulse" style={{ transform: `translate3d(${(pulseTravel * 100).toFixed(2)}%, 0, 0)` }} />
          </div>

          <div className="workflow-pipeline-nodes" style={{ transform: `scale(${cameraScale.toFixed(3)})` }}>
            {layers.map((layer, index) => {
              const state = getLayerState(progress, thresholds[index]);
              const isActive = activeIndex === index;
              const depthScale = isActive ? 1.06 : 0.94 + state.scale * 0.08;
              const verticalReveal = 26 * (1 - state.scale) + (1 - lineProgress) * 16;

              return (
                <article
                  key={layer.title}
                  className="workflow-pipeline-node"
                  data-active={isActive ? "true" : "false"}
                  style={{ ["--node-glow" as string]: state.glow.toFixed(3), ["--workflow-node-delay" as string]: `${index * 90}ms` }}
                >
                  <span
                    className="workflow-node-point"
                    style={{ opacity: state.opacity, transform: `translate(-50%, -50%) scale(${state.scale})` }}
                    aria-hidden
                  />
                  <span key={pulseTick} className="workflow-node-ripple" aria-hidden />
                  <div
                    className="workflow-node-card"
                    style={{ opacity: state.opacity, transform: `translate3d(0, ${verticalReveal}px, 0) scale(${depthScale})` }}
                  >
                    <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-accent">Layer 0{index + 1}</p>
                    <h3
                      className="mt-4 text-[clamp(1.5rem,2.4vw,2.5rem)] font-medium tracking-[-0.05em] text-white"
                      style={{ opacity: state.textOpacity }}
                    >
                      {layer.title}
                    </h3>
                    <p className="mt-4 max-w-sm text-sm leading-7 text-white/82" style={{ opacity: state.textOpacity }}>
                      {layer.detail}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          <div
            className="workflow-overview-card"
            style={{
              opacity: overviewOpacity,
              transform: `translate3d(0, ${(1 - overviewOpacity) * 24}px, 0) scale(${(1 + overviewHold * 0.02).toFixed(3)})`,
            }}
          >
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.2em] text-accent">System overview</p>
            <p className="mt-4 max-w-md text-base leading-8 text-white/84">
              The sequence resolves into one coherent architecture: timing, async execution, interfaces, persistence, and delivery each reinforce the others instead of competing for ownership.
            </p>
            <p className="mt-5 text-xs uppercase tracking-[0.18em] text-white/52">Click the scene to send a pulse through the system.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SystemWorkflowLayers() {
  return (
    <ScrollScene id="workflow" durationVH={480} className="workflow-scroll-section">
      {({ progress }) => <WorkflowContent progress={progress} />}
    </ScrollScene>
  );
}
