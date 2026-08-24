"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { useCallback } from "react";

import { cn } from "@/lib/utils";

export function Panel({
  children,
  className,
  holofote = true,
  accent = "#a78bfa",
  raio = 420,
  as: Tag = "div",
}) {
  const mouseX = useMotionValue(-9999);
  const mouseY = useMotionValue(-9999);

  const aoMover = useCallback(
    (event) => {
      const bounds = event.currentTarget.getBoundingClientRect();
      mouseX.set(event.clientX - bounds.left);
      mouseY.set(event.clientY - bounds.top);
    },
    [mouseX, mouseY],
  );

  const aoSair = useCallback(() => {
    mouseX.set(-9999);
    mouseY.set(-9999);
  }, [mouseX, mouseY]);

  const fundoHolofote = useMotionTemplate`radial-gradient(${raio}px circle at ${mouseX}px ${mouseY}px, color-mix(in oklab, ${accent} 14%, transparent), transparent 72%)`;

  return (
    <Tag
      onMouseMove={holofote ? aoMover : undefined}
      onMouseLeave={holofote ? aoSair : undefined}
      className={cn(
        "group relative isolate overflow-hidden rounded-[20px] border border-hairline bg-ink-raised/70",
        "shadow-[0_1px_0_0_rgba(255,255,255,0.05)_inset,0_24px_60px_-40px_rgba(0,0,0,0.9)]",
        "transition-colors duration-500 hover:border-hairline-strong",
        className,
      )}
    >
      {holofote ? (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: fundoHolofote }}
        />
      ) : null}
      {children}
    </Tag>
  );
}

export function PanelLabel({ children, className, ponto }) {
  return (
    <div className={cn("flex items-center gap-2 label-mono text-slate", className)}>
      {ponto ? (
        <span
          aria-hidden
          className="size-1.5 rounded-full"
          style={{ backgroundColor: ponto, boxShadow: `0 0 10px ${ponto}` }}
        />
      ) : null}
      <span>{children}</span>
    </div>
  );
}
