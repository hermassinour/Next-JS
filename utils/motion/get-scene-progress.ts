export function clamp01(value: number) {
  return Math.max(0, Math.min(1, value));
}

export function getSceneProgress(scrollY: number, sectionTop: number, sectionHeight: number, viewportHeight: number) {
  const range = Math.max(sectionHeight - viewportHeight, 1);
  const rawProgress = (scrollY - sectionTop) / range;
  return clamp01(rawProgress);
}
