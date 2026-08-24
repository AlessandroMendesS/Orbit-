"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import {
  Bell,
  FolderKanban,
  LayoutDashboard,
  Settings,
  Users,
} from "lucide-react";
import { useRef } from "react";

import { ThroughputChart } from "@/components/charts/bar-chart";
import { RadialGauge } from "@/components/charts/radial-gauge";
import { StackedBar } from "@/components/charts/progress-bar";
import { Counter } from "@/components/ui/counter";
import { OrbitWordmark } from "@/components/ui/orbit-mark";
import { PanelLabel } from "@/components/ui/panel";
import { Section, SectionHeader } from "@/components/ui/section";
import { StatusBadge } from "@/components/ui/status-badge";
import {
  EVENTOS_ATIVIDADE,
  CORES_DADOS,
  TAREFAS_DEPENDENCIA,
  ESTATISTICAS_SAUDE,
  DIVISAO_PRIORIDADE,
  PROJETO,
  EQUIPE,
  VAZAO_SEMANAL,
} from "@/lib/landing-data";
import { rotuloSaude } from "@/lib/orbit-rules";

const SIDEBAR = [
  { icon: LayoutDashboard, rotulo: "Dashboard", active: true },
  { icon: FolderKanban, rotulo: "Projetos" },
  { icon: Users, rotulo: "Equipe" },
  { icon: Bell, rotulo: "Atividade" },
  { icon: Settings, rotulo: "Ajustes" },
];

export function DashboardPreview() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const rotateX = useTransform(scrollYProgress, [0, 1], [14, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.4], [0.4, 1]);

  return (
    <Section id="preview" containerClassName="max-w-7xl">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index="07"
          antetitulo="Preview do Dashboard"
          titulo="Tudo, em uma superfície só."
          descricao="Saúde, throughput, dependências, atividade e presença numa única vista — a leitura completa do projeto sem abrir outra aba."
          alinhamento="center"
          className="mx-auto"
        />
      </div>

      <div ref={ref} className="mt-16" style={{ perspective: 1600 }}>
        <motion.div
          style={{ rotateX, scale, opacity, transformOrigin: "center 80%" }}
          className="overflow-hidden rounded-[24px] border border-hairline-strong bg-ink-raised/90 shadow-[0_60px_140px_-60px_rgba(0,0,0,1)]"
        >
          <div className="flex items-center gap-3 border-b border-hairline px-4 py-3">
            <span className="flex gap-1.5" aria-hidden>
              <span className="size-2.5 rounded-full bg-data-coral/70" />
              <span className="size-2.5 rounded-full bg-data-amber/70" />
              <span className="size-2.5 rounded-full bg-data-mint/70" />
            </span>
            <span className="mx-auto rounded-full border border-hairline bg-ink-sunken/70 px-4 py-1 font-mono text-[10px] text-slate">
              orbit.app/projects/nebula-web-platform
            </span>
          </div>

          <div className="grid lg:grid-cols-[13rem_minmax(0,1fr)]">
            <aside className="hidden flex-col gap-1 border-r border-hairline p-4 lg:flex">
              <OrbitWordmark className="mb-6 px-2" />
              {SIDEBAR.map((item) => (
                <span
                  key={item.rotulo}
                  className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] tracking-tight ${
                    item.active ? "bg-white/[0.06] text-chalk" : "text-slate"
                  }`}
                >
                  <item.icon className="size-3.5" aria-hidden />
                  {item.rotulo}
                </span>
              ))}

              <div className="mt-auto rounded-xl border border-hairline bg-ink-sunken/60 p-3">
                <PanelLabel ponto={CORES_DADOS.mint}>Online</PanelLabel>
                <span className="mt-2.5 flex" aria-hidden>
                  {EQUIPE.filter((membro) => membro.conectado).map((membro, index) => (
                    <span
                      key={membro.nome}
                      className="flex size-6 items-center justify-center rounded-full border-2 border-ink-sunken font-mono text-[8px] text-ink"
                      style={{ backgroundColor: membro.accent, marginLeft: index === 0 ? 0 : -7 }}
                    >
                      {membro.iniciais}
                    </span>
                  ))}
                </span>
              </div>
            </aside>

            <div className="p-4 sm:p-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <PanelLabel>{PROJETO.codigo}</PanelLabel>
                  <h3 className="mt-2 text-xl font-medium tracking-[-0.03em] text-chalk">
                    {PROJETO.nome}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  <StatusBadge status="progress" rotulo="4 ativas" />
                  <StatusBadge status="blocked" rotulo="2 bloqueadas" />
                  <StatusBadge status="atrasada" rotulo="1 atrasada" />
                </div>
              </div>

              <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
                <div className="flex flex-col items-center justify-center rounded-2xl border border-hairline bg-ink-sunken/50 p-6">
                  <RadialGauge valor={PROJETO.saude} tamanho={180} espessura={9}>
                    <span className="flex items-start">
                      <Counter
                        valor={PROJETO.saude}
                        className="text-3xl font-medium leading-none tracking-[-0.04em] text-chalk"
                      />
                      <span className="text-sm text-ash">%</span>
                    </span>
                    <span className="mt-1.5 label-mono text-data-mint">
                      {rotuloSaude(PROJETO.saude)}
                    </span>
                  </RadialGauge>

                  <div className="mt-5 grid w-full grid-cols-2 gap-2">
                    {ESTATISTICAS_SAUDE.map((estatistica) => (
                      <div
                        key={estatistica.rotulo}
                        className="rounded-lg border border-hairline px-2.5 py-2"
                      >
                        <PanelLabel ponto={estatistica.cor}>{estatistica.rotulo}</PanelLabel>
                        <Counter
                          valor={estatistica.valor}
                          className="mt-1 block text-base font-medium text-chalk"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid gap-3">
                  <div className="rounded-2xl border border-hairline bg-ink-sunken/50 p-5">
                    <PanelLabel ponto={CORES_DADOS.mint}>Throughput</PanelLabel>
                    <ThroughputChart
                      dados={VAZAO_SEMANAL}
                      className="mt-4"
                      altura={132}
                    />
                  </div>

                  <div className="rounded-2xl border border-hairline bg-ink-sunken/50 p-5">
                    <PanelLabel ponto={CORES_DADOS.coral}>Prioridades</PanelLabel>
                    <StackedBar segmentos={DIVISAO_PRIORIDADE} className="mt-4" />
                  </div>
                </div>
              </div>

              <div className="mt-3 grid gap-3 lg:grid-cols-2">
                <div className="rounded-2xl border border-hairline bg-ink-sunken/50 p-5">
                  <PanelLabel ponto={CORES_DADOS.violet}>Tarefas</PanelLabel>
                  <ul className="mt-3 divide-y divide-hairline">
                    {TAREFAS_DEPENDENCIA.map((tarefa) => (
                      <li key={tarefa.id} className="flex items-center gap-3 py-2.5">
                        <span className="min-w-0 flex-1 truncate text-[13px] tracking-tight text-chalk/90">
                          {tarefa.titulo}
                        </span>
                        <span className="label-mono text-slate">{tarefa.prazo}</span>
                        <StatusBadge status={tarefa.status} />
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-hairline bg-ink-sunken/50 p-5">
                  <PanelLabel ponto={CORES_DADOS.cyan}>Atividade recente</PanelLabel>
                  <ul className="mt-3 divide-y divide-hairline">
                    {EVENTOS_ATIVIDADE.slice(0, 5).map((evento) => (
                      <li key={evento.id} className="flex items-center gap-2.5 py-2.5">
                        <span
                          aria-hidden
                          className="size-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: evento.accent }}
                        />
                        <p className="min-w-0 flex-1 truncate text-[13px] text-ash">
                          <span className="text-chalk">{evento.ator}</span> {evento.acao}{" "}
                          {evento.alvo}
                        </p>
                        <span className="shrink-0 label-mono text-slate">{evento.quando}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
