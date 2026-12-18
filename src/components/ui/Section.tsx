import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = { id: string; labelledBy: string; className?: string; children: ReactNode };

export function Section({ id, labelledBy, className, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("mx-auto max-w-[80rem] px-5 py-16 md:px-16 md:py-24 xl:py-36", className)}
    >
      {children}
    </section>
  );
}
