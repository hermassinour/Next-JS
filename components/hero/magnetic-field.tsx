"use client";

import { useEffect, useRef } from "react";
import { usePerformanceMode } from "@/hooks/use-performance-mode";
import { usePrefersReducedMotion } from "@/motion/use-prefers-reduced-motion";

type NodePoint = {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  depth: number;
};

const NODE_COUNT = 28;
const NODE_COUNT_REDUCED = 20;
const NODE_COUNT_MIN = 14;

export function MagneticField() {
  const reducedMotion = usePrefersReducedMotion();
  const { isLightMode } = usePerformanceMode();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, active: false });
  const nodesRef = useRef<NodePoint[]>([]);
  const metricsRef = useRef({ width: 0, height: 0, heroProgress: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const lowPowerMode =
      reducedMotion ||
      (typeof navigator !== "undefined" &&
        ("connection" in navigator
          ? Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData)
          : false)) ||
      (typeof navigator !== "undefined" && navigator.hardwareConcurrency <= 4) ||
      isLightMode;

    if (lowPowerMode) {
      return;
    }

    const context = canvas.getContext("2d");
    if (!context) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    let adaptiveNodeCount = NODE_COUNT;
    let isVisible = true;
    let isDocumentVisible = document.visibilityState === "visible";

    const setupNodes = (width: number, height: number) => {
      nodesRef.current = Array.from({ length: adaptiveNodeCount }, (_, index) => {
        const band = index % 3;
        const baseX = ((index % 10) + 1) / 11;
        const jitterX = ((index * 13) % 7) * 0.012;
        const baseY = band === 0 ? 0.22 : band === 1 ? 0.5 : 0.76;
        const jitterY = ((index * 17) % 9) * 0.008;
        return {
          x: (baseX + jitterX) * width,
          y: (baseY + jitterY) * height,
          baseX: (baseX + jitterX) * width,
          baseY: (baseY + jitterY) * height,
          vx: 0,
          vy: 0,
          depth: 0.7 + (index % 5) * 0.08,
        };
      });
    };

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      metricsRef.current.width = rect.width;
      metricsRef.current.height = rect.height;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      setupNodes(rect.width, rect.height);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(parent);

    const handlePointerMove = (event: PointerEvent) => {
      const rect = parent.getBoundingClientRect();
      pointerRef.current.x = (event.clientX - rect.left) / Math.max(rect.width, 1);
      pointerRef.current.y = (event.clientY - rect.top) / Math.max(rect.height, 1);
      pointerRef.current.active = true;
    };

    const handlePointerLeave = () => {
      pointerRef.current.x = 0.5;
      pointerRef.current.y = 0.5;
      pointerRef.current.active = false;
    };

    parent.addEventListener("pointermove", handlePointerMove);
    parent.addEventListener("pointerleave", handlePointerLeave);

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry?.isIntersecting ?? true;
      },
      { threshold: 0.08 },
    );

    visibilityObserver.observe(parent);

    const handleVisibilityChange = () => {
      isDocumentVisible = document.visibilityState === "visible";
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    let rafId = 0;
    let lastFrame = 0;
    const frameInterval = 1000 / 30;
    let slowFrameCount = 0;
    const render = () => {
      const now = performance.now();
      if (!isVisible || !isDocumentVisible) {
        rafId = window.requestAnimationFrame(render);
        return;
      }

      if (now - lastFrame < frameInterval) {
        rafId = window.requestAnimationFrame(render);
        return;
      }

      const delta = now - lastFrame;
      if (delta > 42) {
        slowFrameCount += 1;
      } else {
        slowFrameCount = Math.max(0, slowFrameCount - 1);
      }
      if (slowFrameCount > 8 && adaptiveNodeCount > NODE_COUNT_MIN) {
        adaptiveNodeCount = adaptiveNodeCount === NODE_COUNT ? NODE_COUNT_REDUCED : NODE_COUNT_MIN;
        setupNodes(metricsRef.current.width, metricsRef.current.height);
        slowFrameCount = 0;
      }

      lastFrame = now;
      const zoomOut = Math.min(Math.max((metricsRef.current.heroProgress - 0.55) / 0.45, 0), 1);
      const pointerX = pointerRef.current.x * metricsRef.current.width;
      const pointerY = pointerRef.current.y * metricsRef.current.height;

      context.clearRect(0, 0, metricsRef.current.width, metricsRef.current.height);

      const nodes = nodesRef.current;
      nodes.forEach((node, index) => {
        const drift = now * 0.00008 * (1 + index * 0.01);
        const targetX = node.baseX + Math.sin(drift + index) * 10 * node.depth;
        const targetY = node.baseY + Math.cos(drift * 1.2 + index) * 8 * node.depth;
        const dx = pointerX - node.x;
        const dy = pointerY - node.y;
        const distance = Math.hypot(dx, dy);
        const radius = 180;

        if (distance < radius) {
          const force = (1 - distance / radius) * (reducedMotion ? 0.02 : 0.07);
          node.vx += (dx / Math.max(distance, 1)) * force * 18;
          node.vy += (dy / Math.max(distance, 1)) * force * 18;
        }

        node.vx += (targetX - node.x) * 0.012;
        node.vy += (targetY - node.y) * 0.012;
        node.vx *= 0.92;
        node.vy *= 0.92;
        node.x += node.vx;
        node.y += node.vy;
      });

      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const a = nodes[i];
          const b = nodes[j];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance > 180) continue;
          const alpha = (1 - distance / 180) * (0.18 - zoomOut * 0.06);
          context.strokeStyle = `rgba(125,249,208,${alpha.toFixed(3)})`;
          context.lineWidth = 1;
          context.beginPath();
          context.moveTo(a.x, a.y);
          context.lineTo(b.x, b.y);
          context.stroke();
        }
      }

      nodes.forEach((node) => {
        const radius = 2.2 + node.depth * 2.2;
        const gradient = context.createRadialGradient(node.x, node.y, 0, node.x, node.y, radius * 10);
        gradient.addColorStop(0, `rgba(245,247,251,${0.82 - zoomOut * 0.16})`);
        gradient.addColorStop(0.18, `rgba(154,235,255,${0.08 * node.depth})`);
        gradient.addColorStop(0.34, `rgba(125,249,208,${0.12 * node.depth})`);
        gradient.addColorStop(1, "rgba(125,249,208,0)");
        context.fillStyle = gradient;
        context.beginPath();
        context.arc(node.x, node.y, radius * 10, 0, Math.PI * 2);
        context.fill();

        context.fillStyle = "rgba(245,247,251,0.92)";
        context.beginPath();
        context.arc(node.x, node.y, radius, 0, Math.PI * 2);
        context.fill();
      });

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    const syncProgress = () => {
      metricsRef.current.heroProgress = Number.parseFloat(parent.style.getPropertyValue("--hero-progress") || "0");
    };

    syncProgress();

    const progressObserver = new MutationObserver(syncProgress);
    progressObserver.observe(parent, { attributes: true, attributeFilter: ["style"] });

    return () => {
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      progressObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      parent.removeEventListener("pointermove", handlePointerMove);
      parent.removeEventListener("pointerleave", handlePointerLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [isLightMode, reducedMotion]);

  return <canvas ref={canvasRef} className="hero-magnetic-canvas" aria-hidden />;
}
