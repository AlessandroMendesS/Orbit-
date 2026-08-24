"use client";

import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";

export function LaunchButton({ children, className, href = "#launch", icone = true }) {
  return (
    <a
      href={href}
      className={cn(
        "group relative inline-flex h-12 items-center gap-2 overflow-hidden rounded-full bg-chalk px-6",
        "text-ink transition-transform duration-500 ease-orbit hover:scale-[1.02] active:scale-[0.99]",
        className,
      )}
    >
      <span
        aria-hidden
        className="absolute inset-0 -translate-x-full bg-gradient-to-r from-data-violet/0 via-data-violet/40 to-data-violet/0 transition-transform duration-[900ms] ease-orbit group-hover:translate-x-full"
      />
      <span className="relative grid overflow-hidden">
        <span className="text-sm font-medium tracking-tight transition-transform duration-500 ease-orbit group-hover:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden
          className="absolute inset-0 translate-y-full text-sm font-medium tracking-tight transition-transform duration-500 ease-orbit group-hover:translate-y-0"
        >
          {children}
        </span>
      </span>
      {icone ? (
        <ArrowUpRight
          aria-hidden
          className="relative size-4 transition-transform duration-500 ease-orbit group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      ) : null}
    </a>
  );
}

export function GhostButton({ children, className, href = "#preview" }) {
  return (
    <a
      href={href}
      className={cn(
        "group inline-flex h-12 items-center gap-2 rounded-full border border-hairline-strong px-6",
        "text-sm font-medium tracking-tight text-chalk/80 transition-colors duration-300",
        "hover:border-chalk/30 hover:bg-white/[0.04] hover:text-chalk",
        className,
      )}
    >
      {children}
      <span
        aria-hidden
        className="text-ash transition-transform duration-500 ease-orbit group-hover:translate-x-1"
      >
        →
      </span>
    </a>
  );
}
