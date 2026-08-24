"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

import { EASE } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export function BurndownChart({
  dados,
  cor = "#67e8f9",
  className,
  largura = 640,
  altura = 220,
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-12% 0px -12% 0px" });

  const padding = { top: 18, right: 14, bottom: 26, left: 14 };
  const larguraInterna = largura - padding.left - padding.right;
  const alturaInterna = altura - padding.top - padding.bottom;
  const maximo = Math.max(...dados.map((d) => d.restantes));

  const pontos = dados.map((entrada, indice) => ({
    ...entrada,
    x: padding.left + (indice / (dados.length - 1)) * larguraInterna,
    y: padding.top + (1 - entrada.restantes / maximo) * alturaInterna,
  }));

  const linha = pontos.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x},${p.y}`).join(" ");
  const area = `${linha} L ${pontos.at(-1).x},${padding.top + alturaInterna} L ${pontos[0].x},${
    padding.top + alturaInterna
  } Z`;

  const duracaoDesenho = 1.9;

  return (
    <div ref={ref} className={cn("w-full", className)}>
      <svg
        viewBox={`0 0 ${largura} ${altura}`}
        className="h-auto w-full"
        role="img"
        aria-label="Tarefas restantes por semana, caindo de 24 para 6"
      >
        <defs>
          <linearGradient id="burndown-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={cor} stopOpacity="0.28" />
            <stop offset="100%" stopColor={cor} stopOpacity="0" />
          </linearGradient>
        </defs>

        {[0, 0.5, 1].map((razao) => (
          <line
            key={razao}
            x1={padding.left}
            x2={largura - padding.right}
            y1={padding.top + razao * alturaInterna}
            y2={padding.top + razao * alturaInterna}
            stroke="rgba(255,255,255,0.06)"
            strokeDasharray="3 5"
          />
        ))}

        <motion.path
          d={area}
          fill="url(#burndown-fill)"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1.2, delay: 0.5, ease: EASE }}
        />

        <motion.path
          d={linha}
          fill="none"
          stroke={cor}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={inView ? { pathLength: 1 } : {}}
          transition={{ duration: duracaoDesenho, delay: 0.2, ease: EASE }}
        />

        {pontos.map((ponto, indice) => (
          <motion.g
            key={ponto.rotulo}
            initial={{ opacity: 0, scale: 0 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{
              duration: 0.35,
              delay: 0.2 + (indice / (pontos.length - 1)) * duracaoDesenho * 0.85,
              ease: EASE,
            }}
            style={{ transformOrigin: `${ponto.x}px ${ponto.y}px` }}
          >
            <circle cx={ponto.x} cy={ponto.y} r={4.5} fill="#08080a" stroke={cor} strokeWidth={2} />
          </motion.g>
        ))}

        {pontos.map((ponto) => (
          <text
            key={`${ponto.rotulo}-rotulo`}
            x={ponto.x}
            y={altura - 6}
            textAnchor="middle"
            className="fill-slate font-mono"
            style={{ fontSize: 10, letterSpacing: "0.12em" }}
          >
            {ponto.rotulo}
          </text>
        ))}
      </svg>
    </div>
  );
}
