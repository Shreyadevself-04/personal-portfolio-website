"use client";

import { motion } from "motion/react";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/cn";
import { categories, type Project } from "@/lib/projects";
import { useApp, type CategoryFilter } from "@/providers/app-provider";

const filters: CategoryFilter[] = ["All", ...categories];

export function ProjectShowcase({ projects }: { projects: Project[] }) {
  const { activeCategoryFilter, setActiveCategoryFilter, reducedMotion } = useApp();

  const visible = projects.filter((p) => activeCategoryFilter === "All" || p.category === activeCategoryFilter);
  const featured = visible.find((p) => p.featured);
  const rest = visible.filter((p) => p !== featured);

  return (
    <Section id="work" labelledBy="work-title">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 id="work-title">Selected work</h2>
        <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
          {filters.map((f) => {
            const active = f === activeCategoryFilter;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategoryFilter(f)}
                className={cn(
                  "relative isolate min-h-11 rounded-full border border-lavender px-4 text-sm font-semibold transition-colors duration-200",
                  active ? "text-alabaster" : "bg-surface",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-cobalt"
                    transition={reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                {f}
              </button>
            );
          })}
        </div>
      </div>

      <p role="status" aria-live="polite" className="sr-only">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
        {activeCategoryFilter !== "All" ? ` in ${activeCategoryFilter}` : ""}
      </p>

      {visible.length === 0 && <p className="mt-12 text-muted">No projects in this category yet.</p>}

      {featured && (
        <Reveal className="mt-12">
          <ProjectCard project={featured} featured />
        </Reveal>
      )}

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        {rest.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 2) * 0.1} className="xl:[&:nth-child(even)]:mt-12">
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
