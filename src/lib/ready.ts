export type ReadyWindow = Window & { __dzReady?: boolean };

export function markReady() {
  if (typeof window === "undefined") return;
  (window as ReadyWindow).__dzReady = true;
  window.dispatchEvent(new Event("dz:ready"));
}

export function onReady(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  if ((window as ReadyWindow).__dzReady) {
    cb();
    return () => {};
  }
  const handler = () => cb();
  window.addEventListener("dz:ready", handler);
  return () => window.removeEventListener("dz:ready", handler);
}

export const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const isSmallScreen = () =>
  typeof window !== "undefined" && window.matchMedia("(max-width: 1023px)").matches;
