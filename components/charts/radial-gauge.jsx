"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

import { EASE } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const CONTADOR_MARCAS = 36;

export function RadialGauge({
  valor,
  tamanho = 280,
  espessura = 12,
  cor = "#a78bfa",
  corSecundaria = "#67e8f9",
  atraso = 0.15,
  duracao = 2,
  className,
  children,
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px -15% 0px" });

  const centro = tamanho / 2;
  const raio = centro - espessura / 2 - 18;
  const marcaInterna = raio - espessura - 6;
  const marcaExterna = marcaInterna - 7;
  const marcasAcesas = Math.round((valor / 100) * CONTADOR_MARCAS);
  const idGradiente = `gauge-${cor.replace("#", "")}`;

  return (
    <div ref={ref} className={cn("relative", className)} style={{ width: tamanho, height: tamanho }}>
      <svg
        width={tamanho}
        height={tamanho}
        viewBox={`0 0 ${tamanho} ${tamanho}`}
        className="-rotate-90"
        aria-hidden
      >
        <defs>
          <linearGradient id={idGradiente} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={cor} />
            <stop offset="100%" stopColor={corSecundaria} />
          </linearGradient>
        </defs>

        <circle
          cx={centro}
          cy={centro}
          r={raio}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={espessura}
        />

        <motion.circle
          cx={centro}
          cy={centro}
          r={raio}
          fill="none"
          stroke={`url(#${idGradiente})`}
          strokeWidth={espessura}
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1 1"
          initial={{ strokeDashoffset: 1 }}
          animate={inView ? { strokeDashoffset: 1 - valor / 100 } : {}}
          transition={{ duration: duracao, delay: atraso, ease: EASE }}
        />

        {Array.from({ length: CONTADOR_MARCAS }).map((_, indice) => {
          const angulo = (indice / CONTADOR_MARCAS) * Math.PI * 2;
          const acesa = indice < marcasAcesas;
          const arredondar = (n) => Math.round(n * 100) / 100;
          return (
            <motion.line
              key={indice}
              x1={arredondar(centro + Math.cos(angulo) * marcaInterna)}
              y1={arredondar(centro + Math.sin(angulo) * marcaInterna)}
              x2={arredondar(centro + Math.cos(angulo) * marcaExterna)}
              y2={arredondar(centro + Math.sin(angulo) * marcaExterna)}
              stroke={acesa ? cor : "rgba(255,255,255,0.12)"}
              strokeWidth={1}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: acesa ? 0.9 : 0.35 } : {}}
              transition={{
                duration: 0.3,
                delay: atraso + (indice / CONTADOR_MARCAS) * duracao * 0.9,
                ease: "linear",
              }}
            />
          );
        })}
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>
    </div>
  );
}
