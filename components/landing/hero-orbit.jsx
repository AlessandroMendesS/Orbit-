"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";

import { CORES_DADOS } from "@/lib/landing-data";
import { EASE } from "@/components/ui/reveal";

const ANEIS = [
  { raio: 240, duracao: 48, opacidade: 0.16 },
  { raio: 380, duracao: 72, opacidade: 0.1 },
];

const SATELITES = [
  { cor: CORES_DADOS.mint, anel: 0, angulo: 22 },
  { cor: CORES_DADOS.violet, anel: 0, angulo: 198 },
  { cor: CORES_DADOS.cyan, anel: 1, angulo: 84 },
  { cor: CORES_DADOS.pink, anel: 1, angulo: 262 },
];

export function HeroOrbit() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const suaveX = useSpring(mouseX, { stiffness: 40, damping: 22, mass: 0.7 });
  const suaveY = useSpring(mouseY, { stiffness: 40, damping: 22, mass: 0.7 });
  const deslocX = useTransform(suaveX, [-0.5, 0.5], [-18, 18]);
  const deslocY = useTransform(suaveY, [-0.5, 0.5], [-12, 12]);
  const holofoteX = useTransform(suaveX, [-0.5, 0.5], ["36%", "64%"]);
  const holofoteY = useTransform(suaveY, [-0.5, 0.5], ["34%", "52%"]);

  useEffect(() => {
    const aoMover = (evento) => {
      mouseX.set(evento.clientX / window.innerWidth - 0.5);
      mouseY.set(evento.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", aoMover, { passive: true });
    return () => window.removeEventListener("pointermove", aoMover);
  }, [mouseX, mouseY]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 orbit-grid opacity-40 [mask-image:radial-gradient(70%_55%_at_50%_40%,black,transparent_72%)]" />

      <motion.div
        className="absolute size-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[150px]"
        style={{
          left: holofoteX,
          top: holofoteY,
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--color-data-violet) 18%, transparent), transparent 68%)",
        }}
      />

      <div className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 max-sm:scale-[0.55] sm:max-lg:scale-[0.76]">
        <motion.div className="relative h-[840px] w-[840px]" style={{ x: deslocX, y: deslocY }}>
          {ANEIS.map((anel, indice) => (
            <Anel key={anel.raio} anel={anel} indice={indice} />
          ))}
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
    </div>
  );
}

function Anel({ anel, indice }) {
  const sats = SATELITES.filter((satelite) => satelite.anel === indice);
  const diametro = anel.raio * 2;

  return (
    <motion.div
      className="absolute left-1/2 top-1/2"
      style={{ width: diametro, height: diametro, marginLeft: -anel.raio, marginTop: -anel.raio }}
      animate={{ rotate: 360 }}
      transition={{ duration: anel.duracao, repeat: Infinity, ease: "linear" }}
    >
      <svg className="absolute inset-0" viewBox={`0 0 ${diametro} ${diametro}`} fill="none">
        <circle
          cx={anel.raio}
          cy={anel.raio}
          r={anel.raio - 0.5}
          stroke="white"
          strokeOpacity={anel.opacidade}
        />
      </svg>

      {sats.map((satelite) => (
        <span
          key={satelite.angulo}
          className="absolute left-1/2 top-1/2 size-[5px] rounded-full"
          style={{
            backgroundColor: satelite.cor,
            boxShadow: `0 0 10px ${satelite.cor}`,
            transform: `rotate(${satelite.angulo}deg) translateX(${anel.raio}px)`,
          }}
        />
      ))}
    </motion.div>
  );
}
