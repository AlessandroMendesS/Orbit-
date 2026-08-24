import { ROTULO_PRIORIDADE, META_STATUS } from "@/lib/landing-data";
import { cn } from "@/lib/utils";

export function StatusBadge({ status, rotulo, className, pulso = false }) {
  const meta = META_STATUS[status] ?? META_STATUS.todo;
  const texto = rotulo ?? meta.rotulo;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 label-mono",
        className,
      )}
      style={{
        color: meta.cor,
        borderColor: `color-mix(in oklab, ${meta.cor} 30%, transparent)`,
        backgroundColor: `color-mix(in oklab, ${meta.cor} 10%, transparent)`,
      }}
    >
      <span
        aria-hidden
        className={cn("size-1.5 rounded-full", pulso && "animate-pulse")}
        style={{ backgroundColor: meta.cor }}
      />
      {texto}
    </span>
  );
}

export function PriorityTag({ prioridade, className }) {
  const tom = {
    Critical: "text-data-coral",
    High: "text-data-amber",
    Medium: "text-data-cyan",
    Low: "text-data-lilac",
  }[prioridade];

  return (
    <span className={cn("label-mono", tom ?? "text-ash", className)}>
      {ROTULO_PRIORIDADE[prioridade] ?? prioridade}
    </span>
  );
}
