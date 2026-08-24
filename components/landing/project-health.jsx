import { RadialGauge } from "@/components/charts/radial-gauge";
import { ProgressBar } from "@/components/charts/progress-bar";
import { Counter } from "@/components/ui/counter";
import { Panel, PanelLabel } from "@/components/ui/panel";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { CORES_DADOS, FATORES_SAUDE, ESTATISTICAS_SAUDE, PROJETO } from "@/lib/landing-data";
import { rotuloSaude } from "@/lib/orbit-rules";

export function ProjectHealth() {
  return (
    <Section id="health">
      <SectionHeader
        index="01"
        antetitulo="Saúde do Projeto"
        titulo="Um número que realmente significa alguma coisa."
        descricao="Saúde não é vibe. É uma leitura ponderada de conclusão, prazo, fluxo e cobertura de prioridades — então um projeto que entrega rápido deixando trabalho crítico bloqueado ainda aparece como em risco."
      />

      <div className="mt-14 grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <Reveal>
          <Panel accent={CORES_DADOS.violet} className="flex h-full flex-col items-center p-8">
            <PanelLabel ponto={CORES_DADOS.violet} className="self-start">
              Nebula Web Platform · NBL-01
            </PanelLabel>

            <RadialGauge valor={PROJETO.saude} tamanho={272} className="mt-6">
              <div className="flex items-start">
                <Counter
                  valor={PROJETO.saude}
                  duracao={2}
                  atraso={0.15}
                  className="text-[4.25rem] font-medium leading-none tracking-[-0.05em] text-chalk"
                />
                <span className="mt-2 text-2xl text-ash">%</span>
              </div>
              <span className="mt-2 label-mono text-data-mint">
                {rotuloSaude(PROJETO.saude)}
              </span>
            </RadialGauge>

            <div className="mt-8 grid w-full grid-cols-3 gap-3 border-t border-hairline pt-6">
              <MetaSaude rotulo="Velocidade" valor={PROJETO.velocidade} sufixo="/sem" casas={1} />
              <MetaSaude rotulo="Atrasadas" valor={PROJETO.atrasadas} />
              <MetaSaude rotulo="Membros" valor={PROJETO.membros} />
            </div>
          </Panel>
        </Reveal>

        <div className="grid gap-3">
          <Reveal atraso={0.1}>
            <Panel accent={CORES_DADOS.cyan} className="p-7">
              <div className="flex items-center justify-between">
                <PanelLabel ponto={CORES_DADOS.cyan}>Fatores de saúde</PanelLabel>
                <span className="label-mono text-slate">Ponderado</span>
              </div>

              <div className="mt-7 space-y-6">
                {FATORES_SAUDE.map((fator, index) => (
                  <ProgressBar
                    key={fator.rotulo}
                    rotulo={fator.rotulo}
                    valor={fator.valor}
                    cor={fator.cor}
                    dica={fator.peso}
                    atraso={0.15 + index * 0.12}
                  />
                ))}
              </div>
            </Panel>
          </Reveal>

          <RevealGroup className="grid grid-cols-2 gap-3 sm:grid-cols-4" intervalo={0.09}>
            {ESTATISTICAS_SAUDE.map((estatistica, index) => (
              <RevealItem key={estatistica.rotulo}>
                <Panel accent={estatistica.cor} className="h-full p-5">
                  <PanelLabel ponto={estatistica.cor}>{estatistica.rotulo}</PanelLabel>
                  <Counter
                    valor={estatistica.valor}
                    atraso={0.1 + index * 0.09}
                    className="mt-3 block text-3xl font-medium tracking-[-0.03em] text-chalk"
                  />
                </Panel>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </Section>
  );
}

function MetaSaude({ rotulo, valor, sufixo = "", casas = 0 }) {
  return (
    <div className="text-center">
      <Counter
        valor={valor}
        sufixo={sufixo}
        casas={casas}
        atraso={0.6}
        className="block text-lg font-medium tracking-tight text-chalk"
      />
      <span className="mt-1 block label-mono text-slate">{rotulo}</span>
    </div>
  );
}
