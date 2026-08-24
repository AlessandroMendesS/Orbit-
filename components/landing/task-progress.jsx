import { ThroughputChart } from "@/components/charts/bar-chart";
import { BurndownChart } from "@/components/charts/burndown-chart";
import { StackedBar } from "@/components/charts/progress-bar";
import { Counter } from "@/components/ui/counter";
import { Panel, PanelLabel } from "@/components/ui/panel";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import {
  QUEIMA,
  CORES_DADOS,
  DIVISAO_PRIORIDADE,
  PROJETO,
  VAZAO_SEMANAL,
} from "@/lib/landing-data";

export function TaskProgress() {
  return (
    <Section id="progress">
      <SectionHeader
        index="02"
        antetitulo="Progresso das Tarefas"
        titulo="Veja o backlog derreter."
        descricao="Oito semanas de throughput, plotadas no instante em que acontecem. O trabalho entregue sobe enquanto o aberto cai — o cruzamento é a semana em que o time passou à frente."
      />

      <div className="mt-14 grid gap-3 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <Panel accent={CORES_DADOS.mint} className="h-full p-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <PanelLabel ponto={CORES_DADOS.mint}>Throughput semanal</PanelLabel>
                <p className="mt-3 text-2xl font-medium tracking-[-0.03em] text-chalk">
                  <Counter valor={44} atraso={0.2} /> tarefas entregues
                </p>
              </div>

              <div className="flex items-center gap-4">
                <Legenda cor={CORES_DADOS.mint} rotulo="Entregues" />
                <Legenda cor={CORES_DADOS.violet} rotulo="Abertas" />
              </div>
            </div>

            <ThroughputChart dados={VAZAO_SEMANAL} className="mt-8" />
          </Panel>
        </Reveal>

        <div className="grid gap-3">
          <Reveal atraso={0.1}>
            <Panel accent={CORES_DADOS.amber} className="p-7">
              <PanelLabel ponto={CORES_DADOS.amber}>Conclusão</PanelLabel>
              <p className="mt-4 flex items-start">
                <Counter
                  valor={75}
                  atraso={0.15}
                  className="text-5xl font-medium leading-none tracking-[-0.045em] text-chalk"
                />
                <span className="mt-1 text-xl text-ash">%</span>
              </p>
              <p className="mt-3 text-[13px] text-ash">
                <Counter valor={PROJETO.concluidas} atraso={0.3} /> de {PROJETO.total} tarefas feitas
                em 5 milestones.
              </p>
            </Panel>
          </Reveal>

          <Reveal atraso={0.18}>
            <Panel accent={CORES_DADOS.coral} className="flex-1 p-7">
              <PanelLabel ponto={CORES_DADOS.coral}>Distribuição de prioridade</PanelLabel>
              <StackedBar segmentos={DIVISAO_PRIORIDADE} className="mt-6" />
            </Panel>
          </Reveal>
        </div>

        <Reveal atraso={0.12} className="lg:col-span-3">
          <Panel accent={CORES_DADOS.cyan} className="p-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <PanelLabel ponto={CORES_DADOS.cyan}>Burndown</PanelLabel>
                <p className="mt-3 text-2xl font-medium tracking-[-0.03em] text-chalk">
                  <Counter valor={6} atraso={0.2} /> tarefas restantes
                </p>
              </div>
              <p className="max-w-xs text-[13px] leading-relaxed text-ash">
                Projeção de zerar em 1 semana na velocidade atual de{" "}
                <span className="text-chalk">{PROJETO.velocidade} tarefas/semana</span>.
              </p>
            </div>

            <BurndownChart dados={QUEIMA} className="mt-6" />
          </Panel>
        </Reveal>
      </div>
    </Section>
  );
}

function Legenda({ cor, rotulo }) {
  return (
    <span className="flex items-center gap-2 label-mono text-slate">
      <span aria-hidden className="size-2 rounded-sm" style={{ backgroundColor: cor }} />
      {rotulo}
    </span>
  );
}
