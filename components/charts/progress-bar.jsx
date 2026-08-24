"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

import { Counter } from "@/components/ui/counter";
import { EASE } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export function ProgressBar({
  rotulo,
  valor,
  cor = "#a78bfa",
  dica,
  atraso = 0,
  className,
  mostrarValor = true,
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px -10% 0px" });

  return (
    <div ref={ref} className={cn("w-full", className)}>
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-[13px] font-medium tracking-tight text-chalk/90">{rotulo}</span>
        <span className="flex items-baseline gap-2">
          {dica ? <span className="label-mono text-slate">{dica}</span> : null}
          {mostrarValor ? (
            <Counter
              valor={valor}
              sufixo="%"
              atraso={atraso}
              className="font-mono text-[13px] text-chalk"
            />
          ) : null}
        </span>
      </div>

      <div className="relative mt-2.5 h-[6px] w-full overflow-hidden rounded-full bg-white/[0.06]">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            background: `linear-gradient(90deg, color-mix(in oklab, ${cor} 55%, transparent), ${cor})`,
            boxShadow: `0 0 12px color-mix(in oklab, ${cor} 45%, transparent)`,
          }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${valor}%` } : {}}
          transition={{ duration: 1.4, delay: atraso, ease: EASE }}
        />
      </div>
    </div>
  );
}

export function StackedBar({ segmentos, className }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px -10% 0px" });
  const total = segmentos.reduce((soma, segmento) => soma + segmento.valor, 0);

  return (
    <div ref={ref} className={cn("w-full", className)}>
      <div className="flex h-2.5 w-full gap-1 overflow-hidden">
        {segmentos.map((segmento, indice) => (
          <motion.div
            key={segmento.rotulo}
            className="h-full rounded-full"
            style={{ backgroundColor: segmento.cor }}
            initial={{ width: 0, opacity: 0 }}
            animate={inView ? { width: `${(segmento.valor / total) * 100}%`, opacity: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.15 + indice * 0.12, ease: EASE }}
          />
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
        {segmentos.map((segmento, indice) => (
          <motion.div
            key={segmento.rotulo}
            className="flex items-center gap-2"
            initial={{ opacity: 0, y: 6 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.5 + indice * 0.08, ease: EASE }}
          >
            <span
              aria-hidden
              className="size-1.5 shrink-0 rounded-full"
              style={{ backgroundColor: segmento.cor }}
            />
            <span className="label-mono text-slate">{segmento.rotulo}</span>
            <Counter
              valor={segmento.valor}
              atraso={0.5 + indice * 0.08}
              className="ml-auto font-mono text-xs text-chalk"
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
