"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { EVENTOS_ATIVIDADE } from "@/lib/landing-data";
import { cn } from "@/lib/utils";

const VISIVEIS = 5;
const INTERVALO = 3600;

export function ActivityFeed({ className }) {
  const [itens, setItens] = useState(() =>
    EVENTOS_ATIVIDADE.slice(0, VISIVEIS).map((evento, indice) => ({
      ...evento,
      key: `${evento.id}-${indice}`,
    })),
  );
  const cursor = useRef(VISIVEIS);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = setInterval(() => {
      const proximo = EVENTOS_ATIVIDADE[cursor.current % EVENTOS_ATIVIDADE.length];
      const key = `${proximo.id}-${cursor.current}`;
      cursor.current += 1;
      setItens((anteriores) => [{ ...proximo, key }, ...anteriores].slice(0, VISIVEIS));
    }, INTERVALO);

    return () => clearInterval(timer);
  }, []);

  return (
    <ul className={cn("relative flex flex-col", className)}>
      <AnimatePresence initial={false} mode="popLayout">
        {itens.map((evento, indice) => (
          <motion.li
            key={evento.key}
            layout
            initial={{ opacity: 0, y: -18, scale: 0.98 }}
            animate={{ opacity: 1 - indice * 0.14, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 border-b border-hairline py-3.5 last:border-b-0"
          >
            <span
              aria-hidden
              className="flex size-7 shrink-0 items-center justify-center rounded-full font-mono text-[9px] text-ink"
              style={{ backgroundColor: evento.accent }}
            >
              {evento.ator === "ORBIT" ? "OB" : evento.ator.slice(0, 2).toUpperCase()}
            </span>

            <p className="min-w-0 flex-1 truncate text-[13px] text-ash">
              <span className="font-medium text-chalk">{evento.ator}</span> {evento.acao}{" "}
              <span className="text-chalk/90">{evento.alvo}</span>
              {" → "}
              <span style={{ color: evento.accent }}>{evento.detalhe}</span>
            </p>

            <span className="shrink-0 label-mono text-slate">{evento.quando}</span>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}
