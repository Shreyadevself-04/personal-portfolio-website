"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { GemIcon } from "@/components/ui/GemIcon";
import { useApp } from "@/providers/app-provider";

const MIN_MS = 1200;
const MAX_MS = 1800;

export function LoadingCurtain() {
  const { reducedMotion, setCurtainDone, spatialReady } = useApp();
  const readyRef = useRef(false);
  useEffect(() => {
    readyRef.current = spatialReady;
  }, [spatialReady]);
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  // Counter is time-based (the scene is procedural, so there are no assets to track);
  // the wipe waits for the 3D layer to mount, capped at MAX_MS.
  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = now - start;
      const p = Math.min(1, t / MIN_MS);
      setProgress(Math.round(p * 100));
      if ((p === 1 && document.readyState === "complete" && readyRef.current) || t >= MAX_MS) {
        setProgress(100);
        setVisible(false);
        setCurtainDone(true);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [setCurtainDone]);

  return (
    <AnimatePresence initial={false}>
      {visible && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-50 grid place-items-center bg-bg"
          exit={
            reducedMotion
              ? { opacity: 0, transition: { duration: 0.25 } }
              : { y: "-100%", transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } }
          }
        >
          <div className="flex flex-col items-center gap-5">
            <div className="[perspective:600px]">
              <GemIcon className="gem-spin h-20 w-20" />
            </div>
            <p className="font-serif text-2xl text-muted italic tabular-nums">{progress}%</p>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-0.5 bg-[linear-gradient(90deg,var(--color-cobalt),var(--color-lavender),var(--color-vermilion))]" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
