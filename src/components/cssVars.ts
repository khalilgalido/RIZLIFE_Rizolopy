import type { CSSProperties } from "react";

/** Inline custom properties, which React's style type does not know about. */
export const cssVars = (v: Record<`--${string}`, string>): CSSProperties => v as CSSProperties;
