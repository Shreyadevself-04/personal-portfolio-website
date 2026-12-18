"use client";

import { motion } from "motion/react";
import { CausticButton } from "@/components/ui/CausticButton";
import { FrostedCard } from "@/components/ui/FrostedCard";
import { useApp } from "@/providers/app-provider";

const EASE = [0.16, 1, 0.3, 1] as const;
const lines = ["Finding the story", <em key="em">behind the numbers.</em>];

export function Hero() {
  const { curtainDone, reducedMotion } = useApp();
  const dur = reducedMotion ? 0.2 : 0.8;

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="mx-auto grid min-h-[calc(100svh-72px)] max-w-[80rem] items-center gap-12 px-5 py-16 md:px-16 xl:grid-cols-12"
    >
      <div className="xl:col-span-7">
        <h1 id="hero-title">
          {lines.map((line, i) => (
            <span key={i} className="block overflow-hidden pb-[0.12em]">
              <motion.span
                className="block"
                initial={{ y: "100%", opacity: 0 }}
                animate={curtainDone ? { y: 0, opacity: 1 } : undefined}
                transition={{ duration: dur, delay: i * 0.08, ease: EASE }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: reducedMotion ? 0 : 16 }}
          animate={curtainDone ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: dur, delay: 0.3, ease: EASE }}
        >
          <p className="mt-6 max-w-[40ch] text-xl text-muted">
            Second-year dual-degree student in AI and Data Science, drawn to FinTech and the information hidden in
            company numbers.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CausticButton href="#work">Explore Work</CausticButton>
            <CausticButton variant="ghost" href="#playground">
              In My Head
            </CausticButton>
          </div>
        </motion.div>
      </div>

      {/* Phase 4 mounts the 3D prism behind/over this column */}
      <div className="mx-auto w-full max-w-sm xl:col-span-5 xl:max-w-none">
        <FrostedCard
          interactive={false}
          className="drift grid aspect-[4/5] place-items-center rounded-3xl bg-transparent backdrop-blur-none"
        >
          <p className="text-sm text-muted">Portrait placeholder</p>
        </FrostedCard>
      </div>
    </section>
  );
}
