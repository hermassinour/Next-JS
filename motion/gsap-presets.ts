"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const revealEase = "power3.out";
const deepEase = "power4.out";

export function revealUp(targets: gsap.TweenTarget, trigger: Element, scrub = false) {
  return gsap.fromTo(
    targets,
    { y: 20, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.6,
      ease: revealEase,
      stagger: 0.06,
      scrollTrigger: {
        trigger,
        start: "top 80%",
        ...(scrub ? { scrub: 0.8 } : {}),
      },
    },
  );
}

export function revealMask(targets: gsap.TweenTarget, trigger: Element) {
  return textMaskReveal(targets, trigger);
}

export function textMaskReveal(targets: gsap.TweenTarget, trigger: Element, delay = 0) {
  return gsap.fromTo(
    targets,
    { yPercent: 110, opacity: 0 },
    {
      yPercent: 0,
      opacity: 1,
      duration: 1.15,
      ease: deepEase,
      delay,
      stagger: 0.07,
      scrollTrigger: {
        trigger,
        start: "top 84%",
      },
    },
  );
}

export function staggerCards(targets: gsap.TweenTarget, trigger: Element) {
  return gsap.fromTo(
    targets,
    { y: 20, opacity: 0, rotateX: -6, scale: 0.985, transformPerspective: 1400 },
    {
      y: 0,
      opacity: 1,
      rotateX: 0,
      scale: 1,
      duration: 0.6,
      ease: revealEase,
      stagger: {
        each: 0.06,
        from: "start",
      },
      scrollTrigger: {
        trigger,
        start: "top 80%",
      },
    },
  );
}

export function staggerGrid(targets: gsap.TweenTarget, trigger: Element) {
  return staggerCards(targets, trigger);
}

export function parallaxDepth(target: gsap.TweenTarget, trigger: Element, distance = 80, scale = 0.08) {
  return gsap.fromTo(
    target,
    { y: distance * -0.22, scale: 1 + scale, transformOrigin: "center center" },
    {
      y: distance,
      scale: 1 - scale * 0.35,
      ease: "none",
      scrollTrigger: {
        trigger,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    },
  );
}

export function parallaxLayer(target: gsap.TweenTarget, trigger: Element, distance = 80) {
  return parallaxDepth(target, trigger, distance, 0);
}

export function sectionFadeScale(target: gsap.TweenTarget, trigger: Element) {
  return gsap.fromTo(
    target,
    { opacity: 0, scale: 0.985, y: 20 },
    {
      opacity: 1,
      scale: 1,
      y: 0,
      duration: 0.6,
      ease: revealEase,
      stagger: 0.06,
      scrollTrigger: {
        trigger,
        start: "top 80%",
      },
    },
  );
}

export function textLineReveal(targets: gsap.TweenTarget, trigger: Element, delay = 0) {
  return gsap.fromTo(
    targets,
    { yPercent: 120, opacity: 0, filter: "blur(10px)" },
    {
      yPercent: 0,
      opacity: 1,
      filter: "blur(0px)",
      duration: 1.1,
      ease: revealEase,
      delay,
      stagger: 0.08,
      scrollTrigger: {
        trigger,
        start: "top 88%",
      },
    },
  );
}

export function horizontalPinSection({
  section,
  stage,
  track,
  offset = 124,
  scrub = true,
  onUpdate,
}: {
  section: HTMLElement;
  stage: HTMLElement;
  track: HTMLElement;
  offset?: number;
  scrub?: boolean | number;
  onUpdate?: (progress: number) => void;
}) {
  const travel = Math.max(track.scrollWidth - stage.clientWidth, 0);
  const sectionHeight = stage.clientHeight + travel + 80;

  section.style.minHeight = `${sectionHeight}px`;

  return gsap.to(track, {
    x: -travel,
    ease: "none",
    scrollTrigger: {
      trigger: section,
      start: `top top+=${offset}`,
      end: `+=${Math.max(travel, 1)}`,
      pin: stage,
      pinSpacing: true,
      scrub,
      invalidateOnRefresh: true,
      onUpdate: (self) => onUpdate?.(self.progress),
      onRefresh: () => {
        const refreshedTravel = Math.max(track.scrollWidth - stage.clientWidth, 0);
        section.style.minHeight = `${stage.clientHeight + refreshedTravel + 80}px`;
      },
    },
  });
}
