"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import SplitType from "split-type";
import { usePerformanceMode } from "@/hooks/use-performance-mode";
import { useScrollSystem } from "@/hooks/use-scroll-system";
import { usePrefersReducedMotion } from "@/motion/use-prefers-reduced-motion";

type HeroTextProps = {
  title: string;
  copy: string;
};

export function HeroText({ title, copy }: HeroTextProps) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const copyRef = useRef<HTMLParagraphElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const { isLightMode } = usePerformanceMode();
  const { isMobile } = useScrollSystem();

  useEffect(() => {
    if (reducedMotion || isLightMode || isMobile || !sectionRef.current || !titleRef.current || !copyRef.current) {
      return;
    }

    const titleSplit = new SplitType(titleRef.current, { types: "lines" });
    const copySplit = new SplitType(copyRef.current, { types: "lines" });

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: "cubic.out" } });

      timeline
        .fromTo(
          titleSplit.lines,
          { yPercent: 108, y: 22, opacity: 0 },
          { yPercent: 0, y: 0, opacity: 1, duration: 1.04, stagger: 0.1 },
        )
        .fromTo(
          copySplit.lines,
          { yPercent: 84, y: 16, opacity: 0 },
          { yPercent: 0, y: 0, opacity: 1, duration: 0.92, stagger: 0.05 },
          "-=0.52",
        );
    }, sectionRef);

    return () => {
      ctx.revert();
      titleSplit.revert();
      copySplit.revert();
    };
  }, [copy, isLightMode, isMobile, reducedMotion, title]);

  return (
    <div ref={sectionRef} className="space-y-6 hero-copy-stack">
      <h1
        ref={titleRef}
        className="max-w-[680px] font-sans text-[clamp(36px,8vw,52px)] font-normal leading-[1.08] tracking-[-0.02em] text-balance md:text-[clamp(3.2rem,5.6vw,5.8rem)] md:leading-[1] md:tracking-[-0.065em]"
      >
        {title}
      </h1>
      <p ref={copyRef} className="section-copy max-w-[32rem] text-[1rem] leading-7 md:text-[1.04rem] md:leading-8">
        {copy}
      </p>
    </div>
  );
}
