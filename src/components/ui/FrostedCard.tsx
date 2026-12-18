"use client";

import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { useCursorSpotlight } from "@/hooks/useCursorSpotlight";

type Props = { className?: string; interactive?: boolean; children: ReactNode };

export function FrostedCard({ className, interactive = true, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { onPointerMove } = useCursorSpotlight(ref);

  return (
    <div
      ref={ref}
      onPointerMove={interactive ? onPointerMove : undefined}
      className={cn("frosted p-5 md:p-6", interactive && "caustic", className)}
    >
      {children}
    </div>
  );
}
