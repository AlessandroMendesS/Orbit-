"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { HeroConsole } from "@/components/landing/hero-console";
import { HeroOrbit } from "@/components/landing/hero-orbit";
import { GhostButton, LaunchButton } from "@/components/ui/button";
import { EASE } from "@/components/ui/reveal";
import { CORES_DADOS } from "@/lib/landing-data";

const TITULO = [
  { texto: "Todo projeto", destaque: false },
  { texto: "tem um pulso.", destaque: true },
];

const PROVAS = ["Next.js 16", "Supabase Realtime", "Edge Functions", "Zero polling"];

export function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const consoleY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const consoleScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const consoleOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <section ref={ref} id="top" className="relative overflow-hidden">
      <HeroOrbit />

      <div className="relative mx-auto flex min-h-[100svh] w-full max-w-4xl flex-col items-center justify-center px-5 pb-16 pt-28 sm:px-8">
        <motion.div style={{ y: copyY }} className="flex flex-col items-center text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.15 }}
            className="flex items-center gap-2 label-mono text-slate"
          >
            <span className="relative flex size-1.5">
              <span className="absolute inset-0 animate-ping rounded-full bg-data-mint/70" />
              <span className="relative size-1.5 rounded-full bg-data-mint" />
            </span>
            Ao vivo
          </motion.p>

          <h1 className="mt-8 text-[13vw] font-medium leading-[0.92] tracking-[-0.055em] sm:text-7xl lg:text-[5.5rem]">
            {TITULO.map((linha, indiceLinha) => (
              <span key={linha.texto} className="block overflow-hidden">
                <motion.span
                  className={
                    linha.destaque
                      ? "block bg-gradient-to-r from-chalk via-data-cyan to-data-violet bg-clip-text text-transparent"
                      : "block text-chalk"
                  }
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.2, ease: EASE, delay: 0.2 + indiceLinha * 0.1 }}
                >
                  {linha.texto}
                </motion.span>
              </span>
            ))}
          </h1>

          <LinhaPulso />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.55 }}
            className="mt-7 max-w-md text-pretty text-[15px] leading-relaxed text-ash"
          >
            Quando alguém move uma tarefa, o pulso muda — e a equipe inteira vê.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.7 }}
            className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
          >
            <LaunchButton>Lançar Orbit</LaunchButton>
            <GhostButton href="#preview">Ver o dashboard</GhostButton>
          </motion.div>
        </motion.div>
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8">
        <motion.div style={{ y: consoleY, scale: consoleScale, opacity: consoleOpacity }}>
          <motion.div
            initial={{ opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.9 }}
          >
            <HeroConsole />
          </motion.div>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: EASE, delay: 1.2 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3"
        >
          {PROVAS.map((item) => (
            <li key={item} className="flex items-center gap-2 label-mono text-slate">
              <span aria-hidden className="size-1 rounded-full bg-slate" />
              {item}
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

function LinhaPulso() {
  return (
    <motion.svg
      viewBox="0 0 220 28"
      className="mt-7 h-6 w-44"
      fill="none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.65, duration: 0.8 }}
      aria-hidden
    >
      <defs>
        <linearGradient id="gradiente-pulso" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={CORES_DADOS.cyan} stopOpacity="0" />
          <stop offset="45%" stopColor={CORES_DADOS.cyan} />
          <stop offset="100%" stopColor={CORES_DADOS.violet} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 14 H70 L82 14 L92 6 L104 22 L116 14 H220"
        stroke="white"
        strokeOpacity="0.08"
        strokeWidth="1"
      />
      <motion.path
        d="M0 14 H70 L82 14 L92 6 L104 22 L116 14 H220"
        stroke="url(#gradiente-pulso)"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: [0, 1] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.svg>
  );
}
