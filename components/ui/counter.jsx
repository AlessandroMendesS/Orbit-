"use client";

import { useInView, useMotionValueEvent, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

export function Counter({
  valor,
  duracao = 1.7,
  atraso = 0,
  casas = 0,
  prefixo = "",
  sufixo = "",
  className,
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px -15% 0px" });
  const [exibido, setExibido] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const duracaoEfetiva = duracao;
    const atrasoEfetivo = atraso;

    let frame = 0;
    let iniciadoEm = null;

    const tick = (agora) => {
      if (iniciadoEm === null) iniciadoEm = agora;
      const decorrido = (agora - iniciadoEm) / 1000 - atrasoEfetivo;

      if (decorrido >= 0) {
        const progresso = Math.min(decorrido / duracaoEfetiva, 1);
        const suavizado = 1 - Math.pow(1 - progresso, 4);
        setExibido(valor * suavizado);
        if (progresso >= 1) return;
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, valor, duracao, atraso]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefixo}
      {exibido.toFixed(casas)}
      {sufixo}
    </span>
  );
}

export function LiveNumber({ valor, casas = 0, prefixo = "", sufixo = "", className }) {
  const spring = useSpring(0, { stiffness: 90, damping: 18, mass: 0.6 });
  const [exibido, setExibido] = useState(0);

  useEffect(() => {
    spring.set(valor);
  }, [spring, valor]);

  useMotionValueEvent(spring, "change", (latest) => setExibido(latest));

  return (
    <span className={cn("tabular-nums", className)}>
      {prefixo}
      {exibido.toFixed(casas)}
      {sufixo}
    </span>
  );
}
