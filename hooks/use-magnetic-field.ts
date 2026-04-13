"use client";

import { useEffect, useRef } from "react";

export type MagneticNodeDefinition = {
  x: number;
  y: number;
  tx: number;
  ty: number;
  radius: number;
  strength: number;
  depth: number;
};

type UseMagneticFieldArgs = {
  wrapperRef: React.RefObject<HTMLDivElement | null>;
  nodeRefs: React.MutableRefObject<Array<HTMLDivElement | null>>;
  lineRefs: React.MutableRefObject<Array<SVGLineElement | null>>;
  packetRefs: React.MutableRefObject<Array<HTMLSpanElement | null>>;
  nodes: MagneticNodeDefinition[];
  links: Array<[number, number]>;
  packetPaths: Array<[MagneticNodeDefinition, MagneticNodeDefinition]>;
  reducedMotion: boolean;
};

const NODE_LIMIT = 18;

export function useMagneticField({
  wrapperRef,
  nodeRefs,
  lineRefs,
  packetRefs,
  nodes,
  links,
  packetPaths,
  reducedMotion,
}: UseMagneticFieldArgs) {
  const pointerRef = useRef({ x: 0.5, y: 0.5 });
  const targetRef = useRef(nodes.map((node) => ({ x: node.x, y: node.y })));
  const currentRef = useRef(nodes.map((node) => ({ x: node.x, y: node.y, vx: 0, vy: 0 })));
  const packetProgressRef = useRef([0, 0.34, 0.68]);

  useEffect(() => {
    if (!wrapperRef.current) {
      return;
    }

    const wrapper = wrapperRef.current;
    let frameId = 0;

    const handlePointerMove = (event: PointerEvent) => {
      const rect = wrapper.getBoundingClientRect();
      if (!rect.width || !rect.height) {
        return;
      }

      pointerRef.current.x = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1);
      pointerRef.current.y = Math.min(Math.max((event.clientY - rect.top) / rect.height, 0), 1);
    };

    const handlePointerLeave = () => {
      pointerRef.current.x = 0.5;
      pointerRef.current.y = 0.5;
    };

    const render = () => {
      const progress = Number.parseFloat(getComputedStyle(wrapper).getPropertyValue("--hero-progress") || "0");
      const idlePhase = Math.min(progress / 0.3, 1);
      const drawPhase = Math.min(Math.max((progress - 0.3) / 0.3, 0), 1);
      const alignPhase = Math.min(Math.max((progress - 0.6) / 0.4, 0), 1);
      const time = performance.now() * 0.001;
      const pointerX = pointerRef.current.x * 100;
      const pointerY = pointerRef.current.y * 100;

      nodes.forEach((node, index) => {
        const driftX = Math.sin(time * (0.28 + index * 0.03)) * 1.8 * (1 - alignPhase);
        const driftY = Math.cos(time * (0.24 + index * 0.02) + index) * 1.4 * (1 - alignPhase);
        const baseX = node.x + driftX;
        const baseY = node.y + driftY;
        const dx = pointerRef.current.x - baseX / 100;
        const dy = pointerRef.current.y - baseY / 100;
        const attractionX = dx * node.strength * NODE_LIMIT * (0.45 + idlePhase * 0.25);
        const attractionY = dy * node.strength * NODE_LIMIT * (0.45 + idlePhase * 0.25);
        const alignedX = baseX + attractionX * (1 - alignPhase) + (node.tx - baseX) * alignPhase;
        const alignedY = baseY + attractionY * (1 - alignPhase) + (node.ty - baseY) * alignPhase;

        targetRef.current[index].x = alignedX;
        targetRef.current[index].y = alignedY;
      });

      wrapper.style.setProperty("--hero-grid-depth", `${(0.08 + drawPhase * 0.05).toFixed(3)}`);
      wrapper.style.setProperty("--hero-field-zoom", `${(1 - alignPhase * 0.08).toFixed(4)}`);
      wrapper.style.setProperty("--hero-connection-progress", drawPhase.toFixed(4));
      wrapper.style.setProperty("--hero-node-glow", `${(1 - alignPhase * 0.35).toFixed(4)}`);

      currentRef.current.forEach((point, index) => {
        const target = targetRef.current[index];
        const stiffness = reducedMotion ? 0.11 : 0.14;
        const damping = reducedMotion ? 0.74 : 0.84;

        point.vx += (target.x - point.x) * stiffness;
        point.vy += (target.y - point.y) * stiffness;
        point.vx *= damping;
        point.vy *= damping;
        point.x += point.vx;
        point.y += point.vy;

        const node = nodeRefs.current[index];
        if (node) {
          const proximity = 1 - Math.min(Math.hypot(point.x - pointerX, point.y - pointerY) / 26, 1);
          const scale = 0.92 + proximity * 0.2 + alignPhase * 0.08 * nodes[index].depth;
          node.style.transform = `translate3d(calc(${point.x}% - 50%), calc(${point.y}% - 50%), 0) scale(${scale.toFixed(3)})`;
          node.style.opacity = `${0.68 + proximity * 0.24}`;
        }
      });

      links.forEach(([startIndex, endIndex], index) => {
        const line = lineRefs.current[index];
        if (!line) {
          return;
        }

        const start = currentRef.current[startIndex];
        const end = currentRef.current[endIndex];
        const midpointX = (start.x + end.x) / 2;
        const midpointY = (start.y + end.y) / 2;
        const proximity = 1 - Math.min(Math.hypot(midpointX - pointerX, midpointY - pointerY) / 24, 1);
        const length = Math.hypot(end.x - start.x, end.y - start.y);

        line.setAttribute("x1", `${start.x}%`);
        line.setAttribute("y1", `${start.y}%`);
        line.setAttribute("x2", `${end.x}%`);
        line.setAttribute("y2", `${end.y}%`);
        line.style.opacity = `${0.08 + drawPhase * 0.34 + proximity * 0.3}`;
        line.style.strokeDasharray = `${length} ${length}`;
        line.style.strokeDashoffset = `${length * (1 - drawPhase)}`;
      });

      packetRefs.current.forEach((packet, index) => {
        if (!packet) {
          return;
        }

        const [startNode, endNode] = packetPaths[index];
        packetProgressRef.current[index] = (packetProgressRef.current[index] + (reducedMotion ? 0.0014 : 0.0032)) % 1;
        const packetProgress = packetProgressRef.current[index];
        const x = startNode.x + (endNode.x - startNode.x) * packetProgress;
        const y = startNode.y + (endNode.y - startNode.y) * packetProgress;
        packet.style.transform = `translate3d(calc(${x}% - 50%), calc(${y}% - 50%), 0)`;
        packet.style.opacity = `${0.2 + drawPhase * 0.6}`;
      });

      frameId = window.requestAnimationFrame(render);
    };

    wrapper.addEventListener("pointermove", handlePointerMove);
    wrapper.addEventListener("pointerleave", handlePointerLeave);
    frameId = window.requestAnimationFrame(render);

    return () => {
      wrapper.removeEventListener("pointermove", handlePointerMove);
      wrapper.removeEventListener("pointerleave", handlePointerLeave);
      window.cancelAnimationFrame(frameId);
    };
  }, [lineRefs, links, nodeRefs, nodes, packetPaths, packetRefs, reducedMotion, wrapperRef]);
}
