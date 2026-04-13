"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "@/motion/use-prefers-reduced-motion";

gsap.registerPlugin(ScrollTrigger);

const nodes = [
  {
    title: "Interface signals",
    note: "Operational state surfaced so product and admin flows remain scannable under real usage.",
    className: "map-node-interface",
  },
  {
    title: "API contracts",
    note: "Boundaries defined so frontend steps, services, and integrations can evolve without state drift.",
    className: "map-node-api",
  },
  {
    title: "Workflow orchestration",
    note: "Business rules centralized where compliance, booking state, and async transitions demand consistency.",
    className: "map-node-workflow",
  },
  {
    title: "Persistence layer",
    note: "Traceability, recovery, and operational visibility designed into the data model instead of patched in later.",
    className: "map-node-data",
  },
  {
    title: "Delivery surface",
    note: "Release quality, monitoring, and production confidence treated as active architectural layers.",
    className: "map-node-delivery",
  },
];

export function ArchitectureVisualization() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) {
      return;
    }

    const section = sectionRef.current;
    const panels = section.querySelectorAll("[data-map-panel]");
    const lines = section.querySelectorAll("[data-map-line]");
    const points = section.querySelectorAll("[data-map-point]");

    const ctx = gsap.context(() => {
      gsap.fromTo(
        panels,
        { y: 56, opacity: 0, rotateX: -10, transformPerspective: 1400 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1.1,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: section,
            start: "top 70%",
          },
        },
      );

      gsap.fromTo(
        lines,
        { scaleX: 0, opacity: 0.08, transformOrigin: "left center" },
        {
          scaleX: 1,
          opacity: 0.48,
          duration: 1.2,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: {
            trigger: section,
            start: "top 66%",
          },
        },
      );

      gsap.fromTo(
        points,
        { scale: 0.6, opacity: 0.18 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.95,
          ease: "power3.out",
          stagger: 0.06,
          scrollTrigger: {
            trigger: section,
            start: "top 68%",
          },
        },
      );

      gsap.to(section.querySelector("[data-map-stage]"), {
        rotateX: 2.2,
        rotateY: -3.8,
        yPercent: 6,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section ref={sectionRef} className="architecture-map section-block">
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
          <div className="space-y-6 lg:sticky lg:top-28">
            <p className="eyebrow">Interactive system map</p>
            <h2 className="section-title max-w-3xl">Architecture becomes tangible when the system layers show their dependencies in motion.</h2>
            <p className="section-copy max-w-xl">
              This map treats interface state, contracts, workflows, persistence, and delivery as connected decisions
              with their own depth, tension, and operational consequences.
            </p>
          </div>

          <div className="architecture-map-shell panel">
            <div data-map-stage className="architecture-map-stage">
              <div className="architecture-map-grid" />

              <div className="architecture-map-lines" aria-hidden>
                <span data-map-line className="architecture-map-line line-a" />
                <span data-map-line className="architecture-map-line line-b" />
                <span data-map-line className="architecture-map-line line-c" />
                <span data-map-line className="architecture-map-line line-d" />
              </div>

              <div className="architecture-map-points" aria-hidden>
                <span data-map-point className="architecture-map-point point-a" />
                <span data-map-point className="architecture-map-point point-b" />
                <span data-map-point className="architecture-map-point point-c" />
                <span data-map-point className="architecture-map-point point-d" />
                <span data-map-point className="architecture-map-point point-e" />
              </div>

              {nodes.map((node) => (
                <article key={node.title} data-map-panel className={`architecture-map-panel ${node.className}`}>
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-accent">Architecture note</p>
                  <h3 className="mt-4 text-2xl font-medium tracking-[-0.04em] text-white">{node.title}</h3>
                  <p className="architecture-map-note mt-4 text-sm leading-7 text-white/68">{node.note}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
