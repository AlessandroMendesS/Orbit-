"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";

import { Counter } from "@/components/ui/counter";
import { Panel, PanelLabel } from "@/components/ui/panel";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { CORES_DADOS, EQUIPE } from "@/lib/landing-data";
import { ehDispositivoFraco } from "@/lib/perf";
import { cn } from "@/lib/utils";

const Globe = dynamic(() => import("@/components/ui/globe").then((m) => m.Globe), {
  ssr: false,
});

const CONECTADOS = EQUIPE.filter((membro) => membro.conectado);

export function GlobalPresence() {
  const sectionRef = useRef(null);
  const [montado, setMontado] = useState(false);
  const [pronto, setPronto] = useState(false);
  const [selecionado, setSelecionado] = useState(CONECTADOS[0].id);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || ehDispositivoFraco()) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMontado(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const marcadores = useMemo(
    () => CONECTADOS.map(({ id, lat, lng }) => ({ id, lat, lng })),
    [],
  );

  const ativo = EQUIPE.find((membro) => membro.id === selecionado) ?? CONECTADOS[0];
  const latenciaMedia = Math.round(
    CONECTADOS.reduce((soma, membro) => soma + membro.latencia, 0) / CONECTADOS.length,
  );

  return (
    <Section id="global">
      <SectionHeader
        index="06"
        antetitulo="Presença Global"
        titulo="A mesma verdade, em qualquer fuso."
        descricao="A equipe não está na mesma sala. O globo mostra de onde cada pessoa está conectada e por qual região de edge o canal de tempo real passa — arraste para girar, clique em alguém para localizá-la."
      />

      <div
        ref={sectionRef}
        className="mt-14 grid gap-3 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]"
      >
        <Reveal>
          <Panel
            accent={CORES_DADOS.violet}
            holofote={false}
            className="relative aspect-square w-full overflow-hidden p-0 sm:aspect-[4/3] lg:aspect-auto lg:min-h-[30rem]"
          >
            <div className="pointer-events-none absolute inset-0 orbit-grid opacity-30" />

            {montado ? (
              <Globe
                className="absolute inset-0 h-full w-full cursor-grab active:cursor-grabbing"
                markers={marcadores}
                highlight={selecionado}
                dotColor={CORES_DADOS.lilac}
                markerColor={CORES_DADOS.cyan}
                highlightColor={CORES_DADOS.pink}
                oceanColor="#0a0a0d"
                density={7}
                dotSize={4}
                scale={9}
                speed={1.6}
                onReady={() => setPronto(true)}
              />
            ) : null}

            {!pronto ? (
              <div className="absolute inset-0 grid place-items-center">
                <motion.span
                  aria-hidden
                  className="size-40 rounded-full border border-hairline-strong sm:size-56"
                  animate={{ scale: [1, 1.06, 1], opacity: [0.35, 0.7, 0.35] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            ) : null}

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink-raised via-ink-raised/70 to-transparent" />

            <div className="pointer-events-none absolute left-6 top-6">
              <PanelLabel ponto={CORES_DADOS.mint}>Canal de tempo real</PanelLabel>
            </div>

            <div className="pointer-events-none absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="label-mono text-slate">Latência média</p>
                <p className="mt-1 text-2xl font-medium tracking-tight text-chalk tabular-nums">
                  <Counter valor={latenciaMedia} />
                  <span className="ml-1 text-sm text-slate">ms</span>
                </p>
              </div>
              <p className="label-mono text-slate">Arraste para girar</p>
            </div>
          </Panel>
        </Reveal>

        <Reveal atraso={0.1}>
          <Panel holofote={false} className="flex h-full flex-col p-6">
            <div className="flex items-center justify-between">
              <PanelLabel ponto={CORES_DADOS.cyan}>Conectados</PanelLabel>
              <span className="label-mono text-slate">
                <Counter valor={CONECTADOS.length} /> regiões
              </span>
            </div>

            <ul className="mt-5 flex-1 space-y-1.5">
              {CONECTADOS.map((membro) => {
                const estaAtivo = membro.id === selecionado;
                return (
                  <li key={membro.id}>
                    <button
                      type="button"
                      onClick={() => setSelecionado(membro.id)}
                      aria-pressed={estaAtivo}
                      className={cn(
                        "group flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors",
                        estaAtivo
                          ? "border-hairline-strong bg-ink-sunken"
                          : "border-transparent hover:border-hairline hover:bg-ink-sunken/60",
                      )}
                    >
                      <span
                        className="flex size-8 shrink-0 items-center justify-center rounded-full font-mono text-[10px] text-ink"
                        style={{ backgroundColor: membro.accent }}
                      >
                        {membro.iniciais}
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[13px] text-chalk">
                          {membro.cidade}
                        </span>
                        <span className="block label-mono text-slate">
                          {membro.nome} · {membro.regiao}
                        </span>
                      </span>

                      <span className="label-mono shrink-0 tabular-nums text-ash">
                        {membro.latencia}ms
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-5 border-t border-hairline pt-4">
              <p className="label-mono text-slate">Selecionado</p>
              <p className="mt-2 text-[15px] text-chalk">
                {ativo.nome} · {ativo.cidade}
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-ash">
                Editando <span className="text-chalk">{ativo.foco}</span>. Eventos saem de{" "}
                <span className="font-mono text-[12px] text-data-cyan">{ativo.regiao}</span> e
                chegam a todo mundo em {ativo.latencia}ms.
              </p>
            </div>
          </Panel>
        </Reveal>
      </div>
    </Section>
  );
}
