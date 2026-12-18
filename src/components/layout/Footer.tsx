"use client";

import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";
import { CausticButton } from "@/components/ui/CausticButton";
import { sectionHref, site } from "@/lib/site";
import { useApp } from "@/providers/app-provider";

const linkCls =
  "inline-block text-muted transition-[transform,color] duration-200 hover:translate-x-[3px] hover:text-link";
const eyebrow = "mb-4 text-xs font-medium uppercase tracking-[0.08em] text-muted";

export function Footer() {
  const pathname = usePathname();
  const { reducedMotion, reduceMotionManual, toggleReduceMotion } = useApp();

  return (
    <footer className="relative mt-32 overflow-hidden">
      <div
        aria-hidden="true"
        className="h-px bg-[linear-gradient(90deg,var(--color-cobalt),var(--color-lavender),var(--color-vermilion))] opacity-40"
      />
      <div className="mx-auto grid max-w-[80rem] gap-10 px-5 pt-16 md:grid-cols-3 md:px-16">
        <nav aria-label="Footer">
          <p className={eyebrow}>Explore</p>
          <ul className="space-y-2">
            {[...site.nav, { label: "Contact", id: "contact" }].map((n) => (
              <li key={n.id}>
                <a href={sectionHref(pathname, n.id)} className={linkCls}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className={eyebrow}>Elsewhere</p>
          <ul className="space-y-2">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkCls}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col items-start gap-3">
          <CausticButton
            variant="ghost"
            onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" })}
          >
            Back to top
            <ArrowUp size={16} strokeWidth={1.5} aria-hidden="true" />
          </CausticButton>
          <button
            type="button"
            onClick={toggleReduceMotion}
            aria-pressed={reduceMotionManual}
            className="btn btn-ghost"
          >
            Reduce motion: {reduceMotionManual ? "on" : "off"}
          </button>
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="mx-auto mt-12 -mb-[0.18em] max-w-[80rem] px-5 font-serif text-[clamp(6rem,24vw,20rem)] leading-[0.8] tracking-[-0.03em] text-text/10 select-none md:px-16"
      >
        Shreya
      </p>
    </footer>
  );
}
