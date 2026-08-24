import { DependencyGraph } from "@/components/landing/dependency-graph";
import { Panel, PanelLabel } from "@/components/ui/panel";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { StatusBadge } from "@/components/ui/status-badge";
import { CORES_DADOS } from "@/lib/landing-data";

const REGRAS = [
  {
    titulo: "Bloqueio é derivado, nunca digitado",
    corpo: "Uma tarefa fica bloqueada quando qualquer dependência ainda não terminou. Ninguém precisa lembrar de marcar a flag — e ninguém esquece de desmarcar.",
    cor: CORES_DADOS.coral,
  },
  {
    titulo: "Terminar uma libera a próxima",
    corpo: "Marque Dashboard como concluída e Perfil vira pronta no mesmo frame, para todo mundo que está olhando o board.",
    cor: CORES_DADOS.mint,
  },
  {
    titulo: "O caminho crítico se revela sozinho",
    corpo: "Passe o mouse em qualquer tarefa e veja tudo o que ela espera. A cadeia que decide a data de entrega deixa de ser invisível.",
    cor: CORES_DADOS.violet,
  },
];

export function Dependencies() {
  return (
    <Section id="dependencies">
      <SectionHeader
        index="03"
        antetitulo="Dependências"
        titulo="Autenticação → Dashboard → Perfil → Deploy."
        descricao="A maioria das ferramentas deixa você escrever um prazo e torcer. O ORBIT sabe que Deploy não começa enquanto Perfil espera Dashboard — e diz isso em voz alta, antes do prazo escorrer."
      />

      <Reveal className="mt-14">
        <Panel accent={CORES_DADOS.violet} holofote={false} className="p-5 sm:p-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <PanelLabel ponto={CORES_DADOS.violet}>Caminho crítico · NBL-01</PanelLabel>
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge status="done" />
              <StatusBadge status="progress" />
              <StatusBadge status="blocked" />
            </div>
          </div>

          <DependencyGraph />

          <p className="mt-8 border-t border-hairline pt-5 text-[13px] text-ash">
            Duas tarefas estão bloqueadas por uma única dependência incompleta.{" "}
            <span className="text-chalk">Fechar Dashboard libera 2 tarefas</span> e sobe a Saúde do
            Projeto de 82% para 91%.
          </p>
        </Panel>
      </Reveal>

      <div className="mt-3 grid gap-3 md:grid-cols-3">
        {REGRAS.map((regra, indice) => (
          <Reveal key={regra.titulo} atraso={0.08 * indice}>
            <Panel accent={regra.cor} className="h-full p-6">
              <span
                aria-hidden
                className="block h-px w-10"
                style={{ backgroundColor: regra.cor }}
              />
              <h3 className="mt-5 text-[15px] font-medium tracking-tight text-chalk">
                {regra.titulo}
              </h3>
              <p className="mt-2.5 text-[13px] leading-relaxed text-ash">{regra.corpo}</p>
            </Panel>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
