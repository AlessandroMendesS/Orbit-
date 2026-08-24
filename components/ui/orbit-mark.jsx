import { cn } from "@/lib/utils";

export function OrbitMark({ className, girar = true }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("size-7", className)} fill="none" aria-hidden>
      <circle cx="16" cy="16" r="4.5" fill="currentColor" />
      <circle
        cx="16"
        cy="16"
        r="12.5"
        stroke="currentColor"
        strokeOpacity="0.3"
        strokeDasharray="2 4"
      />
      <g
        className={girar ? "animate-[spin_9s_linear_infinite]" : undefined}
        style={{ transformOrigin: "16px 16px", transformBox: "view-box" }}
      >
        <circle cx="28.5" cy="16" r="2.4" fill="currentColor" />
      </g>
    </svg>
  );
}

export function OrbitWordmark({ className }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <OrbitMark className="size-6 text-chalk" />
      <span className="text-[15px] font-semibold tracking-[-0.02em] text-chalk">ORBIT</span>
    </span>
  );
}
