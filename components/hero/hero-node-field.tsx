"use client";

import type { CSSProperties } from "react";
import { useMemo, useRef } from "react";
import { usePrefersReducedMotion } from "@/motion/use-prefers-reduced-motion";
import { useMagneticField, type MagneticNodeDefinition } from "@/hooks/use-magnetic-field";

function createNodes() {
  return [
    { x: 12, y: 18, tx: 14, ty: 20, radius: 8, strength: 0.74, depth: 0.68 },
    { x: 20, y: 30, tx: 22, ty: 28, radius: 9, strength: 0.82, depth: 0.72 },
    { x: 28, y: 16, tx: 31, ty: 18, radius: 10, strength: 0.88, depth: 0.82 },
    { x: 36, y: 24, tx: 38, ty: 26, radius: 8, strength: 0.8, depth: 0.74 },
    { x: 44, y: 12, tx: 46, ty: 16, radius: 9, strength: 0.9, depth: 0.9 },
    { x: 53, y: 22, tx: 56, ty: 24, radius: 11, strength: 1, depth: 1 },
    { x: 62, y: 14, tx: 64, ty: 18, radius: 8, strength: 0.78, depth: 0.72 },
    { x: 72, y: 24, tx: 70, ty: 26, radius: 10, strength: 0.86, depth: 0.8 },
    { x: 82, y: 18, tx: 78, ty: 20, radius: 8, strength: 0.74, depth: 0.68 },
    { x: 18, y: 50, tx: 20, ty: 46, radius: 8, strength: 0.72, depth: 0.66 },
    { x: 26, y: 42, tx: 28, ty: 40, radius: 9, strength: 0.82, depth: 0.74 },
    { x: 36, y: 52, tx: 38, ty: 48, radius: 10, strength: 0.9, depth: 0.84 },
    { x: 48, y: 44, tx: 50, ty: 40, radius: 12, strength: 1, depth: 1 },
    { x: 58, y: 54, tx: 60, ty: 48, radius: 10, strength: 0.92, depth: 0.86 },
    { x: 68, y: 42, tx: 66, ty: 40, radius: 9, strength: 0.82, depth: 0.76 },
    { x: 80, y: 50, tx: 76, ty: 46, radius: 8, strength: 0.72, depth: 0.66 },
    { x: 16, y: 76, tx: 18, ty: 70, radius: 8, strength: 0.68, depth: 0.62 },
    { x: 28, y: 66, tx: 30, ty: 62, radius: 9, strength: 0.74, depth: 0.66 },
    { x: 40, y: 78, tx: 42, ty: 70, radius: 10, strength: 0.84, depth: 0.78 },
    { x: 52, y: 68, tx: 54, ty: 62, radius: 11, strength: 0.94, depth: 0.92 },
    { x: 64, y: 80, tx: 62, ty: 70, radius: 10, strength: 0.86, depth: 0.8 },
    { x: 74, y: 68, tx: 70, ty: 62, radius: 9, strength: 0.76, depth: 0.7 },
    { x: 84, y: 78, tx: 78, ty: 70, radius: 8, strength: 0.68, depth: 0.62 },
  ] satisfies MagneticNodeDefinition[];
}

function createLinks(nodes: MagneticNodeDefinition[]) {
  const links = new Set<string>();

  nodes.forEach((node, index) => {
    const distances = nodes
      .map((candidate, candidateIndex) => ({
        index: candidateIndex,
        distance: Math.hypot(candidate.x - node.x, candidate.y - node.y),
      }))
      .filter((item) => item.index !== index && item.distance < 24)
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 3);

    distances.forEach((item) => {
      const pair = [index, item.index].sort((a, b) => a - b).join(":");
      links.add(pair);
    });
  });

  return Array.from(links).map((value) => {
    const [start, end] = value.split(":").map(Number);
    return [start, end] as [number, number];
  });
}

export function HeroNodeField() {
  const reducedMotion = usePrefersReducedMotion();
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<Array<HTMLDivElement | null>>([]);
  const lineRefs = useRef<Array<SVGLineElement | null>>([]);
  const packetRefs = useRef<Array<HTMLSpanElement | null>>([]);

  const nodes = useMemo(() => createNodes(), []);
  const links = useMemo(() => createLinks(nodes), [nodes]);
  const packetPaths = useMemo(
    () =>
      [
        [nodes[1], nodes[12]],
        [nodes[4], nodes[13]],
        [nodes[10], nodes[19]],
        [nodes[6], nodes[21]],
      ] as Array<[MagneticNodeDefinition, MagneticNodeDefinition]>,
    [nodes],
  );

  useMagneticField({
    wrapperRef,
    nodeRefs,
    lineRefs,
    packetRefs,
    nodes,
    links,
    packetPaths,
    reducedMotion,
  });

  return (
    <div ref={wrapperRef} className="hero-field" aria-hidden>
      <div className="hero-field-grid" />
      <svg className="hero-field-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
        {links.map((_, index) => (
          <line
            key={`line-${index}`}
            ref={(element) => {
              lineRefs.current[index] = element;
            }}
            className="hero-field-line"
            x1="0%"
            y1="0%"
            x2="0%"
            y2="0%"
          />
        ))}
      </svg>

      {nodes.map((node, index) => (
        <div
          key={`node-${index}`}
          ref={(element) => {
            nodeRefs.current[index] = element;
          }}
          className="hero-field-node"
          style={
            {
              left: `${node.x}%`,
              top: `${node.y}%`,
              width: `${node.radius}px`,
              height: `${node.radius}px`,
            } as CSSProperties
          }
        >
          <span className="hero-field-node-core" />
        </div>
      ))}

      {packetPaths.map((_, index) => (
        <span
          key={`packet-${index}`}
          ref={(element) => {
            packetRefs.current[index] = element;
          }}
          className="hero-field-packet"
        />
      ))}
    </div>
  );
}
