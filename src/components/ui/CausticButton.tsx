"use client";

import type { MouseEventHandler, PointerEvent, ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { cn } from "@/lib/cn";
import { useApp } from "@/providers/app-provider";

type Props = {
  variant?: "primary" | "ghost";
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
  children: ReactNode;
};

const SPRING = { stiffness: 220, damping: 18, mass: 0.4 };
const MAX_PULL = 6;
const clamp = (v: number) => Math.max(-MAX_PULL, Math.min(MAX_PULL, v));

export function CausticButton({
  variant = "primary",
  href,
  onClick,
  type = "button",
  disabled,
  className,
  children,
}: Props) {
  const { reducedMotion } = useApp();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, SPRING);
  const sy = useSpring(y, SPRING);

  const onMove = (e: PointerEvent<HTMLSpanElement>) => {
    if (reducedMotion || disabled || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set(clamp((e.clientX - (r.left + r.width / 2)) * 0.2));
    y.set(clamp((e.clientY - (r.top + r.height / 2)) * 0.2));
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const cls = cn("btn grow", variant === "primary" ? "btn-primary" : "btn-ghost");

  return (
    <motion.span
      style={{ x: sx, y: sy }}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={cn("inline-flex", className)}
    >
      {href ? (
        <a href={href} onClick={onClick} className={cls}>
          {children}
        </a>
      ) : (
        <button type={type} onClick={onClick} disabled={disabled} className={cls}>
          {children}
        </button>
      )}
    </motion.span>
  );
}
