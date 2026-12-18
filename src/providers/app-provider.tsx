"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { Category } from "@/lib/projects";

export type Theme = "atelier" | "obsidian";
export type CategoryFilter = "All" | Category;

type AppState = {
  theme: Theme;
  toggleTheme: () => void;
  activeCategoryFilter: CategoryFilter;
  setActiveCategoryFilter: (f: CategoryFilter) => void;
  /** OS preference OR manual footer toggle */
  reducedMotion: boolean;
  reduceMotionManual: boolean;
  toggleReduceMotion: () => void;
  isMobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  /** true once the LoadingCurtain starts its exit wipe; gates hero/nav entrances */
  curtainDone: boolean;
  setCurtainDone: (done: boolean) => void;
  /** true once the 3D canvas (or its fallback) is mounted; the curtain waits for it */
  spatialReady: boolean;
  setSpatialReady: (ready: boolean) => void;
};

const AppContext = createContext<AppState | null>(null);

const readStored = (key: string) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
const store = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {}
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("atelier");
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<CategoryFilter>("All");
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [curtainDone, setCurtainDone] = useState(false);
  const [spatialReady, setSpatialReady] = useState(false);
  const [reduceMotionManual, setReduceMotionManual] = useState(false);
  const osReduced = useReducedMotion();
  const reducedMotion = osReduced || reduceMotionManual;

  // The inline script in layout.tsx already applied the stored theme; sync React to it.
  useEffect(() => {
    // Client-only values (inline script applied the theme before hydration), so they can't be read during render without a hydration mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(document.documentElement.dataset.theme === "obsidian" ? "obsidian" : "atelier");
    setReduceMotionManual(readStored("reduce-motion") === "true");
  }, []);

  useEffect(() => {
    document.documentElement.dataset.reduceMotion = String(reducedMotion);
  }, [reducedMotion]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: Theme = prev === "atelier" ? "obsidian" : "atelier";
      document.documentElement.dataset.theme = next;
      store("theme", next);
      return next;
    });
  }, []);

  const toggleReduceMotion = useCallback(() => {
    setReduceMotionManual((prev) => {
      store("reduce-motion", String(!prev));
      return !prev;
    });
  }, []);

  const value = useMemo(
    () => ({
      theme,
      toggleTheme,
      activeCategoryFilter,
      setActiveCategoryFilter,
      reducedMotion,
      reduceMotionManual,
      toggleReduceMotion,
      isMobileMenuOpen,
      setMobileMenuOpen,
      curtainDone,
      setCurtainDone,
      spatialReady,
      setSpatialReady,
    }),
    [
      theme,
      toggleTheme,
      activeCategoryFilter,
      reducedMotion,
      reduceMotionManual,
      toggleReduceMotion,
      isMobileMenuOpen,
      curtainDone,
      spatialReady,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within <AppProvider>");
  return ctx;
}
