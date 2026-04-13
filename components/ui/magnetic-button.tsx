"use client";

import { useRef } from "react";
import type { LinkProps } from "next/link";
import { usePerformanceMode } from "@/hooks/use-performance-mode";
import { useScrollSystem } from "@/hooks/use-scroll-system";
import { cn } from "@/lib/utils";
import { TransitionLink } from "@/motion/transition-link";

type MagneticButtonProps = LinkProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    label: string;
    className?: string;
  };

export function MagneticButton({ label, className, ...props }: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement | null>(null);
  const { isMobile } = useScrollSystem();
  const { isLightMode } = usePerformanceMode();
  const frameRef = useRef(0);
  const pendingRef = useRef<{ element: HTMLAnchorElement; x: number; y: number } | null>(null);

  const handlePointerMove = (event: React.PointerEvent<HTMLAnchorElement>) => {
    if (isMobile || isLightMode) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const offsetX = ((event.clientX - rect.left) / rect.width - 0.5) * 16;
    const offsetY = ((event.clientY - rect.top) / rect.height - 0.5) * 16;

    pendingRef.current = { element: event.currentTarget, x: offsetX, y: offsetY };

    if (frameRef.current) {
      return;
    }

    frameRef.current = window.requestAnimationFrame(() => {
      const next = pendingRef.current;
      frameRef.current = 0;
      if (!next) return;
      next.element.style.setProperty("--magnet-x", `${next.x.toFixed(2)}px`);
      next.element.style.setProperty("--magnet-y", `${next.y.toFixed(2)}px`);
    });
  };

  const resetMagnet = (event: React.PointerEvent<HTMLAnchorElement> | React.FocusEvent<HTMLAnchorElement>) => {
    pendingRef.current = null;
    if (frameRef.current) {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = 0;
    }
    event.currentTarget.style.setProperty("--magnet-x", "0px");
    event.currentTarget.style.setProperty("--magnet-y", "0px");
  };

  return (
    <TransitionLink
      {...props}
      ref={ref}
      data-cursor={!isMobile ? "interactive" : undefined}
      data-touch-target="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetMagnet}
      onBlur={resetMagnet}
      className={cn(
        "magnetic-button focus-ring inline-flex min-h-[52px] min-w-44 items-center justify-center rounded-full border border-[#44d8b4]/45 bg-[linear-gradient(135deg,#1e8a76,#13946b)] px-6 py-3.5 text-sm font-semibold tracking-[0.1em] text-[#07100e] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] transition duration-200 hover:-translate-y-0.5 hover:border-[#7df9d0]/55 hover:shadow-[0_0_0_1px_rgba(125,249,208,0.12),inset_0_0_20px_rgba(125,249,208,0.12)]",
        isMobile ? "w-full min-w-0 justify-between rounded-[1.1rem] px-5" : "",
        className,
      )}
    >
      {label}
    </TransitionLink>
  );
}
