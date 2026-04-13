"use client";

import { memo, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { usePerformanceMode } from "@/hooks/use-performance-mode";
import { useScrollSystem } from "@/hooks/use-scroll-system";
import type { ProjectEntry } from "@/data/projects";
import { TransitionLink } from "@/motion/transition-link";

type CinematicProjectCardProps = {
  project: ProjectEntry;
  href: string;
};

function getImpactStatement(project: ProjectEntry) {
  return project.impact[0] ?? project.summary ?? project.description;
}

export const CinematicProjectCard = memo(function CinematicProjectCard({ project, href }: CinematicProjectCardProps) {
  const { isMobile } = useScrollSystem();
  const { isLightMode } = usePerformanceMode();
  const frameRef = useRef(0);
  const pendingRef = useRef<{ element: HTMLAnchorElement; x: number; y: number; rotateX: number; rotateY: number } | null>(null);
  const capabilities = project.stackGroups.slice(0, 3);

  const handlePointerMove = (event: React.PointerEvent<HTMLAnchorElement>) => {
    if (isMobile || isLightMode) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    const rotateY = ((event.clientX - rect.left) / rect.width - 0.5) * 5;
    const rotateX = ((event.clientY - rect.top) / rect.height - 0.5) * -4;

    pendingRef.current = { element: event.currentTarget, x, y, rotateX, rotateY };

    if (frameRef.current) {
      return;
    }

    frameRef.current = window.requestAnimationFrame(() => {
      const next = pendingRef.current;
      frameRef.current = 0;
      if (!next) return;
      next.element.style.setProperty("--pointer-x", `${next.x}%`);
      next.element.style.setProperty("--pointer-y", `${next.y}%`);
      next.element.style.setProperty("--card-rotate-x", `${next.rotateX.toFixed(2)}deg`);
      next.element.style.setProperty("--card-rotate-y", `${next.rotateY.toFixed(2)}deg`);
    });
  };

  const handlePointerLeave = (event: React.PointerEvent<HTMLAnchorElement>) => {
    pendingRef.current = null;
    if (frameRef.current) {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = 0;
    }
    event.currentTarget.style.setProperty("--card-rotate-x", "0deg");
    event.currentTarget.style.setProperty("--card-rotate-y", "0deg");
  };

  if (isMobile) {
    return (
      <TransitionLink
        href={href}
        className="cinematic-card cinematic-card-mobile focus-ring group relative block overflow-hidden rounded-[20px] border border-white/10 p-6"
        data-touch-target="true"
      >
        <div className="cinematic-card-surface" />
        <div className="cinematic-card-grid" />
        <div className="relative z-[1] flex flex-col gap-4">
          <div className="cinematic-card-visual cinematic-card-visual-mobile">
            <span className="cinematic-preview-node cinematic-preview-node-a" />
            <span className="cinematic-preview-node cinematic-preview-node-b" />
            <span className="cinematic-preview-node cinematic-preview-node-c" />
            <span className="cinematic-preview-line cinematic-preview-line-a" />
            <span className="cinematic-preview-line cinematic-preview-line-b" />
            <span className="cinematic-preview-line cinematic-preview-line-c" />
          </div>

          <div className="space-y-4">
            <div className="space-y-3">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.22em] text-accent">{project.year}</p>
              <h3 className="text-[clamp(1.85rem,7vw,2.5rem)] font-medium leading-[1.02] tracking-[-0.05em] text-white">
                {project.name}
              </h3>
              <p className="text-[0.98rem] leading-7 tracking-[-0.01em] text-white/82">{project.summary}</p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {capabilities.map((capability) => (
                <span
                  key={capability}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-[0.66rem] uppercase tracking-[0.16em] text-white/76"
                >
                  {capability}
                </span>
              ))}
            </div>

            <div className="inline-flex min-h-[52px] w-full items-center justify-between rounded-[1rem] border border-white/10 bg-white/[0.04] px-4 text-sm uppercase tracking-[0.16em] text-white/82">
              <span>View project</span>
              <ArrowUpRight className="h-4 w-4" />
            </div>
          </div>
        </div>
      </TransitionLink>
    );
  }

  return (
    <TransitionLink
      href={href}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="cinematic-card focus-ring group relative block overflow-hidden rounded-[2.2rem] border border-white/10 p-8 lg:p-12"
      data-cursor="card"
      data-touch-target="true"
    >
      <div className="cinematic-card-surface" />
      <div className="cinematic-card-sweep" />
      <div className="cinematic-card-grid" />

      <div className="relative z-[1] grid gap-10 lg:grid-cols-[0.56fr_0.44fr] lg:items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.22em] text-accent">{project.year}</p>
            <h3 className="cinematic-card-title max-w-[12ch] text-[clamp(2.4rem,4vw,4rem)] font-medium tracking-[-0.06em] text-white">
              {project.name}
            </h3>
            <p className="max-w-xl text-[1.02rem] leading-8 tracking-[-0.02em] text-white/82">{getImpactStatement(project)}</p>
          </div>

          <div className="cinematic-card-footer flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-wrap gap-3">
              {capabilities.map((capability) => (
                <span
                  key={capability}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[0.68rem] uppercase tracking-[0.16em] text-white/76"
                >
                  {capability}
                </span>
              ))}
            </div>

            <div className="cinematic-card-cta inline-flex items-center gap-2 text-sm uppercase tracking-[0.16em] text-muted transition group-hover:text-white">
              <span>View project</span>
              <ArrowUpRight className="cinematic-card-cta-arrow h-4 w-4" />
            </div>
          </div>
        </div>

        <div className="cinematic-card-visual-shell">
          <div className="cinematic-card-visual">
            <span className="cinematic-preview-node cinematic-preview-node-a" />
            <span className="cinematic-preview-node cinematic-preview-node-b" />
            <span className="cinematic-preview-node cinematic-preview-node-c" />
            <span className="cinematic-preview-line cinematic-preview-line-a" />
            <span className="cinematic-preview-line cinematic-preview-line-b" />
            <span className="cinematic-preview-line cinematic-preview-line-c" />
          </div>
        </div>
      </div>
    </TransitionLink>
  );
});
