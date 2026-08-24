"use client";

import { motion } from "framer-motion";

import { cn } from "@/lib/utils";

const INTERVALO = 0.035;

export function TextRoll({ children, className, centrado = false, style }) {
  const letras = children.split("");

  const variantesLinha = (ehSegunda) =>
    letras.map((_, indice) => {
      const atraso = centrado
        ? INTERVALO * Math.abs(indice - (letras.length - 1) / 2)
        : INTERVALO * indice;

      return {
        initial: { y: ehSegunda ? "100%" : 0 },
        hovered: { y: ehSegunda ? 0 : "-100%" },
        transition: { ease: "easeInOut", delay: atraso, duration: 0.32 },
      };
    });

  const cima = variantesLinha(false);
  const baixo = variantesLinha(true);

  return (
    <motion.span
      initial="initial"
      whileHover="hovered"
      whileFocus="hovered"
      className={cn("relative block overflow-hidden", className)}
      style={{ lineHeight: 0.9, ...style }}
    >
      <span className="block">
        {letras.map((letra, indice) => (
          <motion.span
            key={`top-${indice}`}
            className="inline-block"
            variants={{ initial: cima[indice].initial, hovered: cima[indice].hovered }}
            transition={cima[indice].transition}
          >
            {letra === " " ? "\u00a0" : letra}
          </motion.span>
        ))}
      </span>

      <span aria-hidden className="absolute inset-0 block">
        {letras.map((letra, indice) => (
          <motion.span
            key={`bottom-${indice}`}
            className="inline-block"
            variants={{ initial: baixo[indice].initial, hovered: baixo[indice].hovered }}
            transition={baixo[indice].transition}
          >
            {letra === " " ? "\u00a0" : letra}
          </motion.span>
        ))}
      </span>
    </motion.span>
  );
}
