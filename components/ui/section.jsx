"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

import { cn } from "@/lib/utils";

import { Reveal } from "./reveal";

const EASE = [0.16, 1, 0.3, 1];

export function Section({ id, children, className, containerClassName }) {
  return (
    <section
      id={id}
      className={cn("relative border-t border-hairline px-5 py-24 sm:px-8 sm:py-32", className)}
    >
      <div className={cn("mx-auto w-full max-w-6xl", containerClassName)}>{children}</div>
    </section>
  );
}

function PalavrasMascaradas({ texto }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const palavras = String(texto).split(" ");

  return (
    <>
      <span className="sr-only">{texto}</span>
      <span ref={ref} aria-hidden className="inline-flex flex-wrap">
        {palavras.map((palavra, indice) => (
          <span key={`${palavra}-${indice}`} className="inline-block overflow-hidden pb-[0.12em]">
            <motion.span
              className="inline-block"
              initial={{ y: "110%" }}
              animate={inView ? { y: "0%" } : { y: "110%" }}
              transition={{ duration: 0.8, ease: EASE, delay: indice * 0.05 }}
            >
              {palavra}
              {indice < palavras.length - 1 ? "\u00A0" : null}
            </motion.span>
          </span>
        ))}
      </span>
    </>
  );
}

export function SectionHeader({
  index,
  antetitulo,
  titulo,
  descricao,
  alinhamento = "left",
  className,
}) {
  return (
    <div className={cn(alinhamento === "center" && "text-center", className)}>
      <Reveal>
        <div
          className={cn(
            "flex items-center gap-3 label-mono text-slate",
            alinhamento === "center" && "justify-center",
          )}
        >
          <span className="text-data-violet">{index}</span>
          <motion.span
            className="h-px bg-hairline-strong"
            initial={{ width: 0 }}
            whileInView={{ width: "2rem" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
          />
          <span>{antetitulo}</span>
        </div>
      </Reveal>

      <h2
        className={cn(
          "mt-6 max-w-3xl text-balance text-3xl font-medium leading-[1.05] tracking-[-0.03em] text-chalk sm:text-5xl",
          alinhamento === "center" && "mx-auto",
        )}
      >
        <PalavrasMascaradas texto={titulo} />
      </h2>

      {descricao ? (
        <Reveal atraso={0.12}>
          <p
            className={cn(
              "mt-5 max-w-xl text-[15px] leading-relaxed text-ash",
              alinhamento === "center" && "mx-auto",
            )}
          >
            {descricao}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
