"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { useApp } from "@/providers/app-provider";

type Props = { children: ReactNode; delay?: number; className?: string };

/** Play-once scroll entrance (24px rise + fade). */
export function Reveal({ children, delay = 0, className }: Props) {
  const { reducedMotion } = useApp();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reducedMotion ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reducedMotion ? 0.2 : 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
