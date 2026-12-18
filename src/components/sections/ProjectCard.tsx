"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { FrostedCard } from "@/components/ui/FrostedCard";
import { cn } from "@/lib/cn";
import type { Project } from "@/lib/projects";

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const router = useRouter();
  const href = `/work/${project.slug}`;
  const prefetch = () => router.prefetch(href);
  const bg = `linear-gradient(135deg, color-mix(in srgb, ${project.accentColor} 28%, transparent), color-mix(in srgb, var(--color-lavender) 30%, transparent))`;

  return (
    <Link href={href} prefetch={false} onMouseEnter={prefetch} onFocus={prefetch} className="group block rounded-2xl">
      <FrostedCard className="p-3">
        <div className={cn("relative overflow-hidden rounded-2xl", featured ? "aspect-video" : "aspect-[4/3]")}>
          <div
            className="absolute inset-0 grid place-items-center transition-transform duration-[400ms] ease-reveal group-hover:scale-[1.03]"
            style={{ background: bg }}
          >
            <span className="text-sm text-muted">Thumbnail placeholder</span>
          </div>
          <span className="frosted absolute top-3 right-3 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-semibold opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
            View Case Study
            <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
          </span>
        </div>
        <div className="px-2 pt-4 pb-2">
          <h3>{project.title}</h3>
          <p className="mt-1 text-muted">{project.summary}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {[project.category, project.role, project.year].map((t) => (
              <li key={t} className="pill">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </FrostedCard>
    </Link>
  );
}
