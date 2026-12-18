"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FrostedCard } from "@/components/ui/FrostedCard";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/cn";
import { useApp } from "@/providers/app-provider";

gsap.registerPlugin(ScrollTrigger);

const entries = [
  {
    title: "BTech, Artificial Intelligence and Data Science",
    org: "SCTR’s Pune Institute of Technology",
    note: "Second year",
  },
  { title: "BS, Data Science Applications", org: "IIT Madras", note: "In progress" },
  { title: "PR and Outreach Team", org: "Kaziranga-IIT Madras", note: "Member" },
  { title: "Regional Coordinator, Mumbai Region", org: "Kaziranga-IIT Madras", note: "Current", current: true },
];

export function Timeline() {
  const { reducedMotion } = useApp();
  const listRef = useRef<HTMLOListElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);

  // Spine draws in with scroll progress
  useEffect(() => {
    const list = listRef.current;
    const spine = spineRef.current;
    if (!list || !spine) return;
    if (reducedMotion) {
      gsap.set(spine, { scaleY: 1 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        spine,
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: list, start: "top 70%", end: "bottom 60%", scrub: 0.5 } },
      );
    }, list);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <Section id="timeline" labelledBy="timeline-title">
      <h2 id="timeline-title">Education and outreach</h2>
      <ol ref={listRef} className="relative mt-12">
        <div
          ref={spineRef}
          aria-hidden="true"
          className="absolute top-0 left-[5px] h-full w-0.5 origin-top bg-[linear-gradient(to_bottom,var(--color-cobalt),var(--color-lavender),var(--color-vermilion))]"
        />
        {entries.map((e) => (
          <li key={e.title} className="group relative pb-8 pl-10 last:pb-0">
            <span
              aria-hidden="true"
              className={cn(
                "absolute top-7 left-0 h-3 w-3 rotate-45 transition-[transform,box-shadow] duration-300 group-hover:rotate-[135deg] group-hover:shadow-[0_0_0_4px_color-mix(in_srgb,var(--color-vermilion)_40%,transparent)]",
                e.current ? "bg-cobalt shadow-[0_0_12px_var(--color-cobalt)]" : "bg-muted",
              )}
            />
            <Reveal>
              <FrostedCard interactive={false} className="max-w-xl">
                <h3>{e.title}</h3>
                <p className="mt-1 text-muted">
                  {e.org} · {e.note}
                </p>
              </FrostedCard>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
