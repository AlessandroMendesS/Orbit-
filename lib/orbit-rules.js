export const STATUS = {
  A_FAZER: "todo",
  ANDAMENTO: "progress",
  CONCLUIDA: "done",
  BLOQUEADA: "blocked",
};

export const PESO_PRIORIDADE = {
  Critical: 4,
  High: 3,
  Medium: 2,
  Low: 1,
};

export const PESOS_SAUDE = {
  conclusao: 0.4,
  prazo: 0.25,
  fluxo: 0.2,
  prioridade: 0.15,
};

const indexarPorId = (tarefas) => new Map(tarefas.map((tarefa) => [tarefa.id, tarefa]));

export function estaBloqueada(tarefa, tarefasPorId) {
  const dependencias = tarefa.bloqueadaPor ?? [];
  return dependencias.some((id) => tarefasPorId.get(id)?.status !== STATUS.CONCLUIDA);
}

export function resolverStatus(tarefas) {
  const tarefasPorId = indexarPorId(tarefas);

  return tarefas.map((tarefa) => {
    if (tarefa.status === STATUS.CONCLUIDA) return { ...tarefa, status: STATUS.CONCLUIDA };
    if (estaBloqueada(tarefa, tarefasPorId)) return { ...tarefa, status: STATUS.BLOQUEADA };
    return tarefa;
  });
}

export function motivosBloqueio(tarefa, tarefas) {
  const tarefasPorId = indexarPorId(tarefas);
  return (tarefa.bloqueadaPor ?? [])
    .map((id) => tarefasPorId.get(id))
    .filter((dependencia) => dependencia && dependencia.status !== STATUS.CONCLUIDA)
    .map((dependencia) => dependencia.titulo);
}

export function resumir(tarefas) {
  const resolvidas = resolverStatus(tarefas);

  const contagens = {
    total: resolvidas.length,
    concluidas: 0,
    emAndamento: 0,
    bloqueadas: 0,
    aFazer: 0,
    atrasadas: 0,
  };

  for (const tarefa of resolvidas) {
    if (tarefa.status === STATUS.CONCLUIDA) contagens.concluidas += 1;
    else if (tarefa.status === STATUS.BLOQUEADA) contagens.bloqueadas += 1;
    else if (tarefa.status === STATUS.ANDAMENTO) contagens.emAndamento += 1;
    else contagens.aFazer += 1;

    if (tarefa.status !== STATUS.CONCLUIDA && tarefa.atrasada) contagens.atrasadas += 1;
  }

  contagens.progresso =
    contagens.total === 0 ? 0 : Math.round((contagens.concluidas / contagens.total) * 100);

  return contagens;
}

export function saudeProjeto(tarefas) {
  const resolvidas = resolverStatus(tarefas);
  const total = resolvidas.length;
  if (total === 0) return 0;

  const contagens = resumir(tarefas);

  const conclusao = contagens.concluidas / total;
  const prazo = 1 - contagens.atrasadas / total;
  const fluxo = 1 - contagens.bloqueadas / total;

  const pesoDe = (tarefa) => PESO_PRIORIDADE[tarefa.prioridade] ?? 1;
  const pesoTotal = resolvidas.reduce((soma, tarefa) => soma + pesoDe(tarefa), 0);
  const pesoConcluido = resolvidas
    .filter((tarefa) => tarefa.status === STATUS.CONCLUIDA)
    .reduce((soma, tarefa) => soma + pesoDe(tarefa), 0);
  const prioridade = pesoTotal === 0 ? 0 : pesoConcluido / pesoTotal;

  const pontuacao =
    conclusao * PESOS_SAUDE.conclusao +
    prazo * PESOS_SAUDE.prazo +
    fluxo * PESOS_SAUDE.fluxo +
    prioridade * PESOS_SAUDE.prioridade;

  return Math.round(Math.min(Math.max(pontuacao, 0), 1) * 100);
}

export function rotuloSaude(saude) {
  if (saude >= 80) return "Saudável";
  if (saude >= 60) return "Em risco";
  if (saude >= 40) return "Sob pressão";
  return "Crítico";
}
