import type Lenis from "lenis";

export const scrollState = { progress: 0, velocity: 0, activeSection: "hero" };
export const pointerState = { x: 0, y: 0 }; // normalized -1..1
export const motionRefs: { lenis: Lenis | null } = { lenis: null };
