"use client";

import { useCallback, type PointerEvent, type RefObject } from "react";

/** Writes --mouse-x / --mouse-y (px, element-relative) for caustic border effects. */
export function useCursorSpotlight<T extends HTMLElement>(ref: RefObject<T | null>) {
  const onPointerMove = useCallback(
    (e: PointerEvent<T>) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mouse-x", `${e.clientX - r.left}px`);
      el.style.setProperty("--mouse-y", `${e.clientY - r.top}px`);
    },
    [ref],
  );

  return { onPointerMove };
}
