"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useApp } from "@/providers/app-provider";
import { motionRefs, pointerState, scrollState } from "@/lib/motion-state";

gsap.registerPlugin(ScrollTrigger);

/** Lenis -> GSAP ScrollTrigger sync, plus shared scroll/pointer refs for the 3D layer. */
export function MotionProvider({ children }: { children: ReactNode }) {
  const { reducedMotion } = useApp();

  useEffect(() => {
    const onPointer = (e: PointerEvent) => {
      pointerState.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerState.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => window.removeEventListener("pointermove", onPointer);
  }, []);

  useEffect(() => {
    if (reducedMotion) return; // native scroll only

    const lenis = new Lenis({ autoRaf: false, anchors: { offset: -72 } });
    motionRefs.lenis = lenis;
    const tick = (time: number) => lenis.raf(time * 1000);

    lenis.on("scroll", (l: Lenis) => {
      scrollState.progress = l.progress;
      scrollState.velocity = l.velocity;
      ScrollTrigger.update();
    });
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      motionRefs.lenis = null;
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [reducedMotion]);

  return <>{children}</>;
}
