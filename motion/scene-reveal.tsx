"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useScrollSystem } from "@/hooks/use-scroll-system";
import {
  parallaxDepth,
  parallaxLayer,
  revealMask,
  revealUp,
  sectionFadeScale,
  staggerCards,
  staggerGrid,
  textMaskReveal,
} from "@/motion/gsap-presets";
import { usePrefersReducedMotion } from "@/motion/use-prefers-reduced-motion";

gsap.registerPlugin(ScrollTrigger);

type SceneRevealProps = {
  children: React.ReactNode;
  className?: string;
  variant?: "revealUp" | "revealMask" | "textMaskReveal" | "staggerGrid" | "staggerCards" | "sectionFadeScale";
  targetSelector?: string;
  parallaxSelector?: string;
  depthSelector?: string;
};

export function SceneReveal({
  children,
  className,
  variant = "revealUp",
  targetSelector = "[data-reveal]",
  parallaxSelector,
  depthSelector,
}: SceneRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const { isMobile } = useScrollSystem();

  useEffect(() => {
    if (isMobile && ref.current) {
      const node = ref.current;
      const targets = Array.from(node.querySelectorAll<HTMLElement>(targetSelector));

      if (!targets.length) {
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              (entry.target as HTMLElement).dataset.inView = "true";
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.18,
          rootMargin: "0px 0px -10% 0px",
        },
      );

      targets.forEach((target) => {
        target.dataset.mobileReveal = "true";
        observer.observe(target);
      });

      return () => {
        observer.disconnect();
        targets.forEach((target) => {
          delete target.dataset.mobileReveal;
          delete target.dataset.inView;
        });
      };
    }

    if (reducedMotion || !ref.current) {
      return;
    }

    const node = ref.current;
    const targets = node.querySelectorAll(targetSelector);
    const parallaxTargets = parallaxSelector ? node.querySelectorAll(parallaxSelector) : [];
    const depthTargets = depthSelector ? node.querySelectorAll(depthSelector) : [];

    const ctx = gsap.context(() => {
      if (targets.length) {
        if (variant === "textMaskReveal") {
          textMaskReveal(targets, node);
        } else if (variant === "revealMask") {
          revealMask(targets, node);
        } else if (variant === "staggerCards") {
          staggerCards(targets, node);
        } else if (variant === "sectionFadeScale") {
          sectionFadeScale(targets, node);
        } else if (variant === "staggerGrid") {
          staggerGrid(targets, node);
        } else {
          revealUp(targets, node);
        }
      }

      parallaxTargets.forEach((target) => {
        parallaxLayer(target, node, 56);
      });

      depthTargets.forEach((target) => {
        parallaxDepth(target, node, 68, 0.06);
      });
    }, node);

    return () => ctx.revert();
  }, [depthSelector, isMobile, parallaxSelector, reducedMotion, targetSelector, variant]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
