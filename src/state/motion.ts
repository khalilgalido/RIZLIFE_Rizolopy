import type { Settings } from "./settings";

/** Whether to keep movement to a minimum: animations off, reduced motion on, or the device asks for it. */
export const lessMotion = (s: Settings): boolean =>
  !s.anim || s.reduce || matchMedia("(prefers-reduced-motion: reduce)").matches;
