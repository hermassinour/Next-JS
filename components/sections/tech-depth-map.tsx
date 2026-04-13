"use client";

import { motion, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { SCENE_DURATIONS, ScrollSection, useScrollSection } from "@/components/layout/scroll-section";
import { usePerformanceMode } from "@/hooks/use-performance-mode";
import { capabilities } from "@/data/site";

const nodes = [
  { key: "Backend Systems", label: "Backend" },
  { key: "Frontend Experience", label: "Frontend" },
  { key: "Cloud & DevOps", label: "Cloud" },
  { key: "Databases & Architecture", label: "Data" },
];

function TechDepthMapContent() {
  const { sceneProgress } = useScrollSection();
  const { isLightMode } = usePerformanceMode();
  const [activeKey, setActiveKey] = useState(nodes[0].key);
  const frameRef = useRef(0);
  const pendingRef = useRef<{ element: HTMLDivElement; x: string; y: string } | null>(null);
  const active = capabilities.find((item) => item.title === activeKey) ?? capabilities[0];
  const activeIndex = Math.max(
    nodes.findIndex((node) => node.key === activeKey),
    0,
  );
  const opacity = useTransform(sceneProgress, [0, 0.08, 0.9, 0.98], [0.2, 1, 1, 0.18]);
  const y = useTransform(sceneProgress, [0, 0.08], [24, 0]);

  return (
    <motion.section className="tech-depth-map section-block" style={{ opacity, y }}>
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="space-y-6 lg:sticky lg:top-28">
            <p className="eyebrow">Interactive tech depth map</p>
            <h2 className="section-title max-w-3xl">Backend, frontend, cloud, and data architecture read as one connected delivery surface.</h2>
            <p className="section-copy max-w-xl">
              Hover through the stack to see how implementation depth is distributed across product engineering, delivery,
              and architecture.
            </p>
          </div>

          <div className="tech-map-shell panel">
            <div
              className="tech-map-stage"
              onMouseMove={(event) => {
                if (isLightMode) {
                  return;
                }

                const rect = event.currentTarget.getBoundingClientRect();
                const x = ((event.clientX - rect.left) / rect.width - 0.5).toFixed(3);
                const y = ((event.clientY - rect.top) / rect.height - 0.5).toFixed(3);
                pendingRef.current = { element: event.currentTarget, x, y };

                if (frameRef.current) {
                  return;
                }

                frameRef.current = window.requestAnimationFrame(() => {
                  const next = pendingRef.current;
                  frameRef.current = 0;
                  if (!next) return;
                  next.element.style.setProperty("--tech-pointer-x", next.x);
                  next.element.style.setProperty("--tech-pointer-y", next.y);
                });
              }}
              onMouseLeave={(event) => {
                pendingRef.current = null;
                if (frameRef.current) {
                  window.cancelAnimationFrame(frameRef.current);
                  frameRef.current = 0;
                }
                event.currentTarget.style.setProperty("--tech-pointer-x", "0");
                event.currentTarget.style.setProperty("--tech-pointer-y", "0");
              }}
              data-active-index={activeIndex}
            >
              <div className="tech-map-lines" aria-hidden>
                <span className="tech-map-line tech-map-line-a" />
                <span className="tech-map-line tech-map-line-b" />
                <span className="tech-map-line tech-map-line-c" />
              </div>

              <div className="tech-map-grid">
                {nodes.map((node, index) => {
                  const capability = capabilities.find((item) => item.title === node.key);
                  const isActive = activeKey === node.key;

                  return (
                    <motion.button
                      key={node.key}
                      type="button"
                      className="tech-map-node"
                      data-active={isActive ? "true" : "false"}
                      data-index={index}
                      data-cursor="card"
                      onHoverStart={() => setActiveKey(node.key)}
                      onFocus={() => setActiveKey(node.key)}
                      whileHover={{ scale: 1.02, y: -3 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <span className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-accent">{node.label}</span>
                      <span className="mt-4 block text-2xl tracking-[-0.04em] text-white">{capability?.title}</span>
                    </motion.button>
                  );
                })}
              </div>

              <motion.aside
                key={active.title}
                className="tech-map-detail"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-accent">Active depth</p>
                <h3 className="mt-4 text-3xl tracking-[-0.05em] text-white">{active.title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/72">{active.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {active.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-[0.68rem] uppercase tracking-[0.14em] text-white/78"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.aside>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

export function TechDepthMap() {
  return (
    <ScrollSection id="tech-depth-map" duration={SCENE_DURATIONS.techDepthMap} className="tech-depth-scroll-section">
      <TechDepthMapContent />
    </ScrollSection>
  );
}
