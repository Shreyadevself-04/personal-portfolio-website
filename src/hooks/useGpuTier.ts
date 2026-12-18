"use client";

import { useEffect, useState } from "react";

export type GpuInfo = {
  ready: boolean;
  tier: number;
  /** true => skip Three.js and mount <WebGLFallback /> */
  useFallback: boolean;
};

const MOBILE_MAX = 768;

export function useGpuTier(): GpuInfo {
  const [info, setInfo] = useState<GpuInfo>({ ready: false, tier: 0, useFallback: true });

  useEffect(() => {
    let cancelled = false;
    const fallback: GpuInfo = { ready: true, tier: 0, useFallback: true };
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

    const detect = async (): Promise<GpuInfo> => {
      if (window.innerWidth < MOBILE_MAX || saveData) return fallback;
      try {
        const { getGPUTier } = await import("detect-gpu");
        const { tier, type } = await getGPUTier();
        return { ready: true, tier, useFallback: tier < 2 || type === "FALLBACK" };
      } catch {
        return fallback;
      }
    };

    detect().then((result) => {
      if (!cancelled) setInfo(result);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return info;
}
