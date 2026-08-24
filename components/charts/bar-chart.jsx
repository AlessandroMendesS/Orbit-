"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

import { EASE } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export function ThroughputChart({
  dados,
  corEnviadas = "#86efac",
  corAbertas = "#a78bfa",
  className,
  altura = 232,
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-12% 0px -12% 0px" });
  const [ativo, setAtivo] = useState(null);

  const maximo = Math.max(...dados.map((d) => Math.max(d.enviadas, d.abertas)));

  return (
    <div ref={ref} className={cn("w-full", className)}>
      <div className="relative" style={{ height: altura }}>
        {[0, 0.25, 0.5, 0.75, 1].map((linha) => (
          <div
            key={linha}
            aria-hidden
            className="absolute inset-x-0 border-t border-dashed border-white/[0.06]"
            style={{ top: `${linha * 100}%` }}
          />
        ))}

        <div className="absolute inset-0 flex items-end gap-2 sm:gap-3">
          {dados.map((entrada, indice) => {
            const estaAtivo = ativo === indice;
            return (
              <div
                key={entrada.rotulo}
                className="group/bar relative flex h-full flex-1 items-end gap-1"
                onMouseEnter={() => setAtivo(indice)}
                onMouseLeave={() => setAtivo(null)}
              >
                <motion.div
                  className="relative w-full rounded-t-[4px]"
                  style={{
                    background: `linear-gradient(to top, color-mix(in oklab, ${corEnviadas} 35%, transparent), ${corEnviadas})`,
                  }}
                  initial={{ height: 0 }}
                  animate={inView ? { height: `${(entrada.enviadas / maximo) * 100}%` } : {}}
                  transition={{ duration: 1.1, delay: 0.1 + indice * 0.07, ease: EASE }}
                />
                <motion.div
                  className="w-full rounded-t-[4px]"
                  style={{
                    background: `color-mix(in oklab, ${corAbertas} 26%, transparent)`,
                    borderTop: `1px solid color-mix(in oklab, ${corAbertas} 60%, transparent)`,
                  }}
                  initial={{ height: 0 }}
                  animate={inView ? { height: `${(entrada.abertas / maximo) * 100}%` } : {}}
                  transition={{ duration: 1.1, delay: 0.18 + indice * 0.07, ease: EASE }}
                />

                <div
                  className={cn(
                    "pointer-events-none absolute -top-2 left-1/2 z-20 -translate-x-1/2 -translate-y-full",
                    "rounded-lg border border-hairline-strong bg-ink-sunken/95 px-2.5 py-2 backdrop-blur",
                    "transition-all duration-200",
                    estaAtivo ? "opacity-100" : "translate-y-[calc(-100%+4px)] opacity-0",
                  )}
                >
                  <p className="label-mono text-slate">{entrada.rotulo}</p>
                  <p className="mt-1.5 whitespace-nowrap text-xs text-chalk">
                    <span style={{ color: corEnviadas }}>{entrada.enviadas}</span> entregues ·{" "}
                    <span style={{ color: corAbertas }}>{entrada.abertas}</span> abertas
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-3 flex gap-2 sm:gap-3">
        {dados.map((entrada, indice) => (
          <span
            key={entrada.rotulo}
            className={cn(
              "flex-1 text-center label-mono transition-colors duration-200",
              ativo === indice ? "text-chalk" : "text-slate",
            )}
          >
            {entrada.rotulo}
          </span>
        ))}
      </div>
    </div>
  );
}
