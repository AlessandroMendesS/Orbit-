"use client";

import { motion } from "framer-motion";

import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1];

export function Reveal({
  children,
  className,
  atraso = 0,
  y = 28,
  x = 0,
  blur = false,
  duracao = 0.85,
  once = true,
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x, ...(blur ? { filter: "blur(6px)" } : null) }}
      whileInView={{ opacity: 1, y: 0, x: 0, ...(blur ? { filter: "blur(0px)" } : null) }}
      viewport={{ once, margin: "-12% 0px -12% 0px" }}
      transition={{ duration: duracao, delay: atraso, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function RevealGroup({ children, className, intervalo = 0.08, atraso = 0 }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: intervalo, delayChildren: atraso } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({ children, className, y = 22 }) {
  return (
    <motion.div
      className={cn(className)}
      variants={{
        hidden: { opacity: 0, y },
        visible: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.75, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export { EASE };
