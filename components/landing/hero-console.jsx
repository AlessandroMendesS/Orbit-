"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Circle, Loader, Lock, MousePointerClick } from "lucide-react";
import { useMemo, useState } from "react";

import { LiveNumber } from "@/components/ui/counter";
import { Panel, PanelLabel } from "@/components/ui/panel";
import { PriorityTag, StatusBadge } from "@/components/ui/status-badge";
import { CORES_DADOS, EQUIPE } from "@/lib/landing-data";
import {
  STATUS,
  motivosBloqueio,
  rotuloSaude,
  saudeProjeto,
  resolverStatus,
  resumir,
} from "@/lib/orbit-rules";
import { cn } from "@/lib/utils";

const TAREFAS_INICIAIS = [
  {
    id: "auth",
    titulo: "Autenticação",
    status: STATUS.CONCLUIDA,
    prioridade: "Critical",
    dono: "AL",
    prazo: "04 mar",
    bloqueadaPor: [],
  },
  {
    id: "dashboard",
    titulo: "Dashboard",
    status: STATUS.CONCLUIDA,
    prioridade: "Critical",
    dono: "JO",
    prazo: "18 mar",
    bloqueadaPor: ["auth"],
  },
  {
    id: "profile",
    titulo: "Perfil",
    status: STATUS.ANDAMENTO,
    prioridade: "Medium",
    dono: "MA",
    prazo: "22 mar",
    bloqueadaPor: ["dashboard"],
  },
  {
    id: "deploy",
    titulo: "Deploy",
    status: STATUS.A_FAZER,
    prioridade: "High",
    dono: "SO",
    prazo: "27 mar",
    bloqueadaPor: ["profile"],
  },
];

const PROXIMO_STATUS = {
  [STATUS.A_FAZER]: STATUS.ANDAMENTO,
  [STATUS.ANDAMENTO]: STATUS.CONCLUIDA,
  [STATUS.CONCLUIDA]: STATUS.A_FAZER,
};

const ICONE_STATUS = {
  [STATUS.CONCLUIDA]: Check,
  [STATUS.ANDAMENTO]: Loader,
  [STATUS.BLOQUEADA]: Lock,
  [STATUS.A_FAZER]: Circle,
};

const ATOR_POR_DONO = {
  AL: "Aled",
  JO: "João",
  MA: "Maria",
  SO: "Sofia",
};

const TEXTO_STATUS = {
  [STATUS.CONCLUIDA]: "Concluída",
  [STATUS.ANDAMENTO]: "Em andamento",
  [STATUS.A_FAZER]: "A fazer",
  [STATUS.BLOQUEADA]: "Bloqueada",
};

export function HeroConsole() {
  const [tarefas, setTarefas] = useState(TAREFAS_INICIAIS);
  const [registro, setRegistro] = useState([
    { id: "seed", ator: "ORBIT", texto: "sincronizou o workspace", detalhe: "Realtime" },
  ]);

  const resolvidas = useMemo(() => resolverStatus(tarefas), [tarefas]);
  const contagens = useMemo(() => resumir(tarefas), [tarefas]);
  const saude = useMemo(() => saudeProjeto(tarefas), [tarefas]);

  const avancar = (tarefa) => {
    if (tarefa.status === STATUS.BLOQUEADA) return;

    const proximoStatus = PROXIMO_STATUS[tarefa.status];
    setTarefas((anteriores) =>
      anteriores.map((item) =>
        item.id === tarefa.id ? { ...item, status: proximoStatus } : item,
      ),
    );
    setRegistro((anterior) =>
      [
        {
          id: `${tarefa.id}-${proximoStatus}-${Date.now()}`,
          ator: ATOR_POR_DONO[tarefa.dono] ?? "Aled",
          texto: `moveu ${tarefa.titulo} →`,
          detalhe: TEXTO_STATUS[proximoStatus],
        },
        ...anterior,
      ].slice(0, 4),
    );
  };

  const estatisticas = [
    { rotulo: "Tarefas", valor: contagens.total, cor: CORES_DADOS.lilac },
    { rotulo: "Feitas", valor: contagens.concluidas, cor: CORES_DADOS.mint },
    { rotulo: "Ativas", valor: contagens.emAndamento, cor: CORES_DADOS.blue },
    { rotulo: "Bloqueadas", valor: contagens.bloqueadas, cor: CORES_DADOS.coral },
  ];

  return (
    <Panel accent={CORES_DADOS.violet} className="w-full p-3 sm:p-4">
      <div className="flex flex-wrap items-center gap-3 px-1.5 pb-3 sm:px-2">
        <div className="flex items-center gap-2">
          <span className="flex gap-1.5" aria-hidden>
            <span className="size-2 rounded-full bg-white/15" />
            <span className="size-2 rounded-full bg-white/15" />
            <span className="size-2 rounded-full bg-white/15" />
          </span>
          <span className="ml-2 text-[13px] font-medium tracking-tight text-chalk">
            Apollo Redesign
          </span>
          <span className="rounded-full border border-hairline px-2 py-0.5 label-mono text-slate">
            Sandbox
          </span>
        </div>

        <div className="ml-auto flex items-center gap-3">
          <div className="hidden items-center sm:flex">
            {EQUIPE.slice(0, 4).map((membro, indice) => (
              <span
                key={membro.nome}
                title={`${membro.nome} — ${membro.foco}`}
                className="flex size-6 items-center justify-center rounded-full border border-ink-raised font-mono text-[9px] text-ink"
                style={{ backgroundColor: membro.accent, marginLeft: indice === 0 ? 0 : -6 }}
              >
                {membro.iniciais}
              </span>
            ))}
          </div>
          <span className="flex items-center gap-1.5 rounded-full border border-data-mint/25 bg-data-mint/10 px-2 py-1 label-mono text-data-mint">
            <span className="size-1.5 animate-pulse rounded-full bg-data-mint" aria-hidden />
            Ao vivo
          </span>
        </div>
      </div>

      <div className="grid gap-3 rounded-2xl border border-hairline bg-ink-sunken/50 p-3 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)]">
        <div className="flex flex-col gap-3">
          <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-hairline bg-ink-raised/50 px-4 py-6">
            <PanelLabel ponto={CORES_DADOS.violet}>Saúde do Projeto</PanelLabel>
            <div className="mt-4 flex items-start">
              <LiveNumber
                valor={saude}
                className="text-5xl font-medium leading-none tracking-[-0.04em] text-chalk"
              />
              <span className="mt-1 text-xl text-ash">%</span>
            </div>
            <span
              className="mt-3 label-mono"
              style={{
                color:
                  saude >= 80
                    ? CORES_DADOS.mint
                    : saude >= 60
                      ? CORES_DADOS.amber
                      : CORES_DADOS.coral,
              }}
            >
              {rotuloSaude(saude)}
            </span>

            <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
              <motion.div
                className="h-full rounded-full"
                style={{
                  background: `linear-gradient(90deg, ${CORES_DADOS.violet}, ${CORES_DADOS.cyan})`,
                }}
                animate={{ width: `${saude}%` }}
                transition={{ type: "spring", stiffness: 90, damping: 18 }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {estatisticas.map((estatistica) => (
              <div
                key={estatistica.rotulo}
                className="rounded-xl border border-hairline bg-ink-raised/50 px-3 py-2.5"
              >
                <PanelLabel ponto={estatistica.cor}>{estatistica.rotulo}</PanelLabel>
                <LiveNumber
                  valor={estatistica.valor}
                  className="mt-1.5 block text-xl font-medium tracking-tight text-chalk"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col rounded-xl border border-hairline bg-ink-raised/50">
          <div className="flex items-center justify-between border-b border-hairline px-3.5 py-2.5">
            <PanelLabel>Cadeia de dependências</PanelLabel>
            <span className="flex items-center gap-1.5 label-mono text-slate">
              <MousePointerClick className="size-3" aria-hidden />
              Clique para avançar
            </span>
          </div>

          <ul className="flex-1 divide-y divide-hairline">
            {resolvidas.map((tarefa, indice) => {
              const Icone = ICONE_STATUS[tarefa.status];
              const motivos = motivosBloqueio(tarefa, resolvidas);
              const desabilitada = tarefa.status === STATUS.BLOQUEADA;

              return (
                <li key={tarefa.id}>
                  <button
                    type="button"
                    onClick={() => avancar(tarefa)}
                    disabled={desabilitada}
                    title={
                      desabilitada
                        ? `Bloqueada por ${motivos.join(", ")}`
                        : `Avançar ${tarefa.titulo} para ${TEXTO_STATUS[PROXIMO_STATUS[tarefa.status]]}`
                    }
                    className={cn(
                      "group/task flex w-full items-center gap-3 px-3.5 py-3 text-left transition-colors duration-300",
                      desabilitada ? "cursor-not-allowed" : "hover:bg-white/[0.03]",
                    )}
                  >
                    <span className="flex flex-col items-center gap-1" aria-hidden>
                      <span
                        className="flex size-6 items-center justify-center rounded-full border"
                        style={{
                          borderColor:
                            tarefa.status === STATUS.CONCLUIDA
                              ? `color-mix(in oklab, ${CORES_DADOS.mint} 45%, transparent)`
                              : "rgba(255,255,255,0.12)",
                          color:
                            tarefa.status === STATUS.CONCLUIDA
                              ? CORES_DADOS.mint
                              : tarefa.status === STATUS.BLOQUEADA
                                ? CORES_DADOS.coral
                                : tarefa.status === STATUS.ANDAMENTO
                                  ? CORES_DADOS.blue
                                  : "#62626d",
                        }}
                      >
                        <Icone
                          className={cn(
                            "size-3",
                            tarefa.status === STATUS.ANDAMENTO && "animate-spin",
                          )}
                        />
                      </span>
                      {indice < resolvidas.length - 1 ? (
                        <span className="h-2 w-px bg-hairline-strong" />
                      ) : null}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="truncate text-[13px] font-medium tracking-tight text-chalk">
                          {tarefa.titulo}
                        </span>
                        <PriorityTag prioridade={tarefa.prioridade} />
                      </span>
                      <span className="mt-0.5 block truncate label-mono text-slate">
                        {desabilitada
                          ? `Aguardando ${motivos.join(" · ")}`
                          : `Prazo ${tarefa.prazo}`}
                      </span>
                    </span>

                    <StatusBadge
                      status={tarefa.status}
                      pulso={tarefa.status === STATUS.ANDAMENTO}
                      className="shrink-0"
                    />
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="border-t border-hairline px-3.5 py-2.5">
            <div className="relative h-5 overflow-hidden">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.p
                  key={registro[0].id}
                  initial={{ y: 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -14, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 truncate text-xs text-ash"
                >
                  <span className="text-chalk">{registro[0].ator}</span> {registro[0].texto}{" "}
                  <span className="text-data-cyan">{registro[0].detalhe}</span>
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}
