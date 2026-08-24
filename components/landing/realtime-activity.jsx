import { ActivityFeed } from "@/components/landing/activity-feed";
import { Counter } from "@/components/ui/counter";
import { Panel, PanelLabel } from "@/components/ui/panel";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { CORES_DADOS } from "@/lib/landing-data";

const METRICAS = [
  { rotulo: "Latência mediana", valor: 42, sufixo: "ms", cor: CORES_DADOS.cyan },
  { rotulo: "Eventos hoje", valor: 318, sufixo: "", cor: CORES_DADOS.violet },
  { rotulo: "Requests de polling", valor: 0, sufixo: "", cor: CORES_DADOS.mint },
];

export function RealtimeActivity() {
  return (
    <Section id="realtime">
      <SectionHeader
        index="04"
        antetitulo="Atividade em Tempo Real"
        titulo="Sem botão de atualizar. Não tem o que atualizar."
        descricao="Toda mudança de status, prioridade e prazo viaja por um canal Supabase Realtime e pousa em todo board aberto ao mesmo tempo. O feed de atividade é o audit trail que você nunca precisou construir."
      />

      <div className="mt-14 grid gap-3 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <Reveal>
          <Panel accent={CORES_DADOS.cyan} className="h-full p-7">
            <div className="flex items-center justify-between gap-4 border-b border-hairline pb-4">
              <PanelLabel ponto={CORES_DADOS.cyan}>Feed de atividade</PanelLabel>
              <span className="flex items-center gap-1.5 rounded-full border border-data-mint/25 bg-data-mint/10 px-2 py-1 label-mono text-data-mint">
                <span aria-hidden className="size-1.5 animate-pulse rounded-full bg-data-mint" />
                Inscrito
              </span>
            </div>

            <ActivityFeed className="mt-2" />
          </Panel>
        </Reveal>

        <div className="grid gap-3">
          <Reveal atraso={0.1}>
            <Panel accent={CORES_DADOS.violet} className="p-7">
              <PanelLabel ponto={CORES_DADOS.violet}>Canal</PanelLabel>
              <p className="mt-4 font-mono text-[13px] leading-relaxed text-ash">
                <span className="text-data-lilac">supabase</span>
                <br />
                <span className="pl-3">.channel(</span>
                <span className="text-data-mint">&quot;project:NBL-01&quot;</span>
                <span>)</span>
                <br />
                <span className="pl-3">.on(</span>
                <span className="text-data-mint">&quot;postgres_changes&quot;</span>
                <span>, handler)</span>
                <br />
                <span className="pl-3">.subscribe()</span>
              </p>
              <p className="mt-5 border-t border-hairline pt-4 text-[13px] leading-relaxed text-ash">
                Uma inscrição por projeto. Linhas de tarefa, recálculos de saúde e presença
                viajam no mesmo socket.
              </p>
            </Panel>
          </Reveal>

          <Reveal atraso={0.18}>
            <Panel accent={CORES_DADOS.mint} className="grid flex-1 grid-cols-3 divide-x divide-hairline p-0">
              {METRICAS.map((metrica, indice) => (
                <div key={metrica.rotulo} className="px-4 py-6 text-center">
                  <span
                    className="block text-2xl font-medium tracking-[-0.03em]"
                    style={{ color: metrica.cor }}
                  >
                    <Counter
                      valor={metrica.valor}
                      sufixo={metrica.sufixo}
                      atraso={0.15 + indice * 0.1}
                    />
                  </span>
                  <span className="mt-2 block label-mono text-slate">{metrica.rotulo}</span>
                </div>
              ))}
            </Panel>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
