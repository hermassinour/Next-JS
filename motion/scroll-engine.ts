"use client";

export const SCROLL_LERP = 0.08;
export const SCROLL_SPIKE_LERP = 0.048;
export const SCENE_TRANSITION_LERP = 0.062;
export const SCROLL_SETTLE_LERP = 0.054;
export const SCENE_ANTICIPATION_START = 0.05;
export const SCENE_ANTICIPATION_END = 0.95;

export function clamp01(value: number) {
  return Math.max(0, Math.min(1, value));
}

export function lerp(from: number, to: number, factor = SCROLL_LERP) {
  return from + (to - from) * factor;
}

export function getDocumentProgress(scrollY: number, documentHeight: number, viewportHeight: number) {
  const maxScroll = Math.max(documentHeight - viewportHeight, 1);
  return clamp01(scrollY / maxScroll);
}

export function getSceneDurationHeight(durationVH: number, viewportHeight: number, contentHeight: number) {
  return Math.max((durationVH / 100) * viewportHeight, contentHeight, viewportHeight);
}

export function normalizeScrollVelocity(value: number) {
  return clamp(value / 32, -1.15, 1.15);
}

export function normalizeWheelDelta(deltaY: number, deltaMode: number) {
  const modeMultiplier = deltaMode === 1 ? 16 : deltaMode === 2 ? window.innerHeight : 1;
  return Math.abs(deltaY * modeMultiplier);
}

export function isLargeWheelSpike(delta: number) {
  return delta > 120;
}

export function remapSceneProgress(progress: number, start = SCENE_ANTICIPATION_START, end = SCENE_ANTICIPATION_END) {
  if (end <= start) {
    return clamp01(progress);
  }

  return clamp01((progress - start) / (end - start));
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}
