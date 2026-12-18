"use client";

import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { WebGLFallback } from "@/components/canvas/WebGLFallback";
import { useGpuTier } from "@/hooks/useGpuTier";
import { useApp } from "@/providers/app-provider";

// Three.js is only fetched when the GPU check passes
const Scene = lazy(() => import("@/components/canvas/Scene"));

class Boundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function SpatialLayer() {
  const gpu = useGpuTier();
  const { theme, reducedMotion, setSpatialReady } = useApp();
  const pathname = usePathname();
  const [heroObserved, setHeroObserved] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [failed, setFailed] = useState(false);

  // The scene is hero-only: hide it (and stop rendering) once the hero leaves the viewport
  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;
    const io = new IntersectionObserver(([entry]) => setHeroObserved(entry.isIntersecting));
    io.observe(hero);
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const heroInView = pathname === "/" && heroObserved; // the hero only exists on the home route
  const useFallback = gpu.useFallback || failed;
  useEffect(() => {
    if (gpu.ready && useFallback) setSpatialReady(true);
  }, [gpu.ready, useFallback, setSpatialReady]);

  if (!gpu.ready) return null;

  const frameloop = reducedMotion ? "demand" : heroInView && tabVisible ? "always" : "never";

  return (
    <div
      aria-hidden="true"
      tabIndex={-1}
      className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-[400ms]"
      style={{ opacity: heroInView ? 1 : 0 }}
    >
      {useFallback ? (
        <WebGLFallback paused={!heroInView || !tabVisible} />
      ) : (
        <Boundary onError={() => setFailed(true)}>
          <Suspense fallback={null}>
            <Scene
              tier={gpu.tier}
              theme={theme}
              reducedMotion={reducedMotion}
              frameloop={frameloop}
              onReady={() => setSpatialReady(true)}
              onLost={() => setFailed(true)}
            />
          </Suspense>
        </Boundary>
      )}
    </div>
  );
}
