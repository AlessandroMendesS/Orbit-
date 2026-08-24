"use client";

import { motion } from "framer-motion";
import { MousePointer2 } from "lucide-react";

import { Counter } from "@/components/ui/counter";
import { Panel, PanelLabel } from "@/components/ui/panel";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { CORES_DADOS, EQUIPE } from "@/lib/landing-data";
import { cn } from "@/lib/utils";

const CURSORES = [
  { nome: "Aled", accent: CORES_DADOS.violet, path: { x: [40, 210, 130, 40], y: [30, 90, 170, 30] }, duracao: 16 },
  { nome: "Maria", accent: CORES_DADOS.pink, path: { x: [240, 90, 260, 240], y: [150, 40, 110, 150] }, duracao: 19 },
  { nome: "João", accent: CORES_DADOS.blue, path: { x: [150, 280, 60, 150], y: [190, 130, 60, 190] }, duracao: 22 },
];

export function TeamPresence() {
  const conectados = EQUIPE.filter((membro) => membro.conectado);

  return (
    <Section id="team">
      <SectionHeader
        index="05"
        antetitulo="Presença da Equipe"
        titulo="Você vê quem mais está na sala."
        descricao="Presença viaja no mesmo canal que os dados. Você sempre sabe quem está online, o que estão olhando e se a tarefa que você vai tocar já tem alguém em cima."
      />

      <div className="mt-14 grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <Reveal>
          <Panel accent={CORES_DADOS.violet} holofote={false} className="relative h-full min-h-[22rem] overflow-hidden p-7">
            <div className="flex items-center justify-between">
              <PanelLabel ponto={CORES_DADOS.mint}>Online agora</PanelLabel>
              <span className="label-mono text-slate">
                <Counter valor={conectados.length} /> / {EQUIPE.length}
              </span>
            </div>

            <div className="pointer-events-none absolute inset-0 orbit-grid opacity-60 [mask-image:radial-gradient(70%_70%_at_50%_50%,black,transparent)]" />

            {CURSORES.map((cursor, index) => (
              <motion.div
                key={cursor.nome}
                aria-hidden
                className="absolute left-0 top-0 flex items-center gap-1.5"
                animate={{ x: cursor.path.x, y: cursor.path.y }}
                transition={{
                  duration: cursor.duracao,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.6,
                }}
              >
                <MousePointer2
                  className="size-4 drop-shadow"
                  style={{ color: cursor.accent, fill: cursor.accent }}
                />
                <span
                  className="rounded-full px-2 py-0.5 font-mono text-[10px] text-ink"
                  style={{ backgroundColor: cursor.accent }}
                >
                  {cursor.nome}
                </span>
              </motion.div>
            ))}

            <div className="absolute inset-x-7 bottom-7">
              <div className="flex items-center gap-3 rounded-xl border border-hairline bg-ink-sunken/80 px-4 py-3 backdrop-blur">
                <span className="flex" aria-hidden>
                  {conectados.map((membro, index) => (
                    <span
                      key={membro.nome}
                      className="flex size-7 items-center justify-center rounded-full border-2 border-ink-sunken font-mono text-[9px] text-ink"
                      style={{ backgroundColor: membro.accent, marginLeft: index === 0 ? 0 : -8 }}
                    >
                      {membro.iniciais}
                    </span>
                  ))}
                </span>
                <p className="text-[13px] text-ash">
                  <span className="text-chalk">4 colegas</span> editando NBL-01
                </p>
              </div>
            </div>
          </Panel>
        </Reveal>

        <RevealGroup className="grid gap-3 sm:grid-cols-2" intervalo={0.08}>
          {EQUIPE.map((membro) => (
            <RevealItem key={membro.nome}>
              <Panel accent={membro.accent} className="h-full p-5">
                <div className="flex items-start gap-3">
                  <span className="relative shrink-0">
                    <span
                      className="flex size-10 items-center justify-center rounded-full font-mono text-xs text-ink"
                      style={{ backgroundColor: membro.accent }}
                    >
                      {membro.iniciais}
                    </span>
                    <span
                      aria-hidden
                      className={cn(
                        "absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-ink-raised",
                        membro.conectado ? "bg-data-mint" : "bg-slate",
                      )}
                    />
                  </span>

                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-medium tracking-tight text-chalk">
                      {membro.nome}
                    </p>
                    <p className="mt-0.5 label-mono text-slate">{membro.cargo}</p>
                  </div>
                </div>

                <div className="mt-4 border-t border-hairline pt-3">
                  <p className="label-mono text-slate">
                    {membro.conectado ? "Vendo" : "Visto por último"}
                  </p>
                  <p className="mt-1.5 truncate text-[13px] text-ash">
                    {membro.conectado ? membro.foco : "há 2h"}
                  </p>
                </div>
              </Panel>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
