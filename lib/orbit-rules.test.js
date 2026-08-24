import { describe, expect, it } from "vitest";

import {
  STATUS,
  estaBloqueada,
  motivosBloqueio,
  resolverStatus,
  resumir,
  rotuloSaude,
  saudeProjeto,
} from "./orbit-rules";

const cadeia = () => [
  {
    id: "auth",
    titulo: "Authentication",
    status: STATUS.CONCLUIDA,
    prioridade: "Critical",
    bloqueadaPor: [],
  },
  {
    id: "dash",
    titulo: "Dashboard",
    status: STATUS.ANDAMENTO,
    prioridade: "Critical",
    bloqueadaPor: ["auth"],
  },
  {
    id: "profile",
    titulo: "Profile",
    status: STATUS.A_FAZER,
    prioridade: "Medium",
    bloqueadaPor: ["dash"],
  },
  {
    id: "deploy",
    titulo: "Deploy",
    status: STATUS.A_FAZER,
    prioridade: "High",
    bloqueadaPor: ["profile"],
  },
];

describe("estaBloqueada", () => {
  it("trata tarefa sem dependências como liberada", () => {
    const tarefas = cadeia();
    const porId = new Map(tarefas.map((tarefa) => [tarefa.id, tarefa]));
    expect(estaBloqueada(tarefas[0], porId)).toBe(false);
  });

  it("bloqueia tarefa cuja dependência não está concluída", () => {
    const tarefas = cadeia();
    const porId = new Map(tarefas.map((tarefa) => [tarefa.id, tarefa]));
    expect(estaBloqueada(tarefas[2], porId)).toBe(true);
  });

  it("libera tarefa quando todas as dependências estão concluídas", () => {
    const tarefas = cadeia();
    tarefas[1].status = STATUS.CONCLUIDA;
    const porId = new Map(tarefas.map((tarefa) => [tarefa.id, tarefa]));
    expect(estaBloqueada(tarefas[2], porId)).toBe(false);
  });
});

describe("resolverStatus", () => {
  it("deriva bloqueio da cadeia de dependências", () => {
    const resolvidas = resolverStatus(cadeia());
    expect(resolvidas.map((tarefa) => tarefa.status)).toEqual([
      STATUS.CONCLUIDA,
      STATUS.ANDAMENTO,
      STATUS.BLOQUEADA,
      STATUS.BLOQUEADA,
    ]);
  });

  it("nunca sobrescreve uma tarefa concluída", () => {
    const tarefas = cadeia();
    tarefas[2].status = STATUS.CONCLUIDA;
    const resolvidas = resolverStatus(tarefas);
    expect(resolvidas[2].status).toBe(STATUS.CONCLUIDA);
  });

  it("libera a próxima tarefa quando o bloqueio conclui", () => {
    const tarefas = cadeia();
    tarefas[1].status = STATUS.CONCLUIDA;
    const resolvidas = resolverStatus(tarefas);
    expect(resolvidas[2].status).toBe(STATUS.A_FAZER);
    expect(resolvidas[3].status).toBe(STATUS.BLOQUEADA);
  });
});

describe("motivosBloqueio", () => {
  it("nomeia apenas as dependências ainda abertas", () => {
    const tarefas = cadeia();
    expect(motivosBloqueio(tarefas[2], tarefas)).toEqual(["Dashboard"]);
    expect(motivosBloqueio(tarefas[1], tarefas)).toEqual([]);
  });
});

describe("resumir", () => {
  it("conta cada tarefa exatamente uma vez", () => {
    const contagens = resumir(cadeia());
    expect(contagens).toMatchObject({
      total: 4,
      concluidas: 1,
      emAndamento: 1,
      bloqueadas: 2,
      aFazer: 0,
    });
    expect(
      contagens.concluidas + contagens.emAndamento + contagens.bloqueadas + contagens.aFazer,
    ).toBe(contagens.total);
  });

  it("reporta conclusão como porcentagem", () => {
    expect(resumir(cadeia()).progresso).toBe(25);
  });

  it("só conta atraso em trabalho ainda aberto", () => {
    const tarefas = cadeia();
    tarefas[0].atrasada = true;
    tarefas[2].atrasada = true;
    expect(resumir(tarefas).atrasadas).toBe(1);
  });
});

describe("saudeProjeto", () => {
  it("retorna 0 para projeto vazio", () => {
    expect(saudeProjeto([])).toBe(0);
  });

  it("retorna 100 quando tudo está concluído", () => {
    const tarefas = cadeia().map((tarefa) => ({ ...tarefa, status: STATUS.CONCLUIDA }));
    expect(saudeProjeto(tarefas)).toBe(100);
  });

  it("penaliza trabalho bloqueado mesmo com mesma conclusão", () => {
    const tarefas = cadeia();
    const semDependencias = tarefas.map((tarefa) => ({ ...tarefa, bloqueadaPor: [] }));
    expect(saudeProjeto(tarefas)).toBeLessThan(saudeProjeto(semDependencias));
  });

  it("penaliza trabalho atrasado", () => {
    const tarefas = cadeia();
    const atrasadas = tarefas.map((tarefa) => ({ ...tarefa, atrasada: true }));
    expect(saudeProjeto(atrasadas)).toBeLessThan(saudeProjeto(tarefas));
  });

  it("pesa trabalho crítico mais que prioridade baixa", () => {
    const base = [
      { id: "a", titulo: "A", status: STATUS.CONCLUIDA, prioridade: "Critical", bloqueadaPor: [] },
      { id: "b", titulo: "B", status: STATUS.A_FAZER, prioridade: "Low", bloqueadaPor: [] },
    ];
    const invertido = [
      { id: "a", titulo: "A", status: STATUS.A_FAZER, prioridade: "Critical", bloqueadaPor: [] },
      { id: "b", titulo: "B", status: STATUS.CONCLUIDA, prioridade: "Low", bloqueadaPor: [] },
    ];
    expect(saudeProjeto(base)).toBeGreaterThan(saudeProjeto(invertido));
  });

  it("permanece entre 0 e 100", () => {
    const tarefas = cadeia().map((tarefa) => ({
      ...tarefa,
      status: STATUS.A_FAZER,
      atrasada: true,
    }));
    const saude = saudeProjeto(tarefas);
    expect(saude).toBeGreaterThanOrEqual(0);
    expect(saude).toBeLessThanOrEqual(100);
  });
});

describe("rotuloSaude", () => {
  it("mapeia scores para os rótulos usados na UI", () => {
    expect(rotuloSaude(95)).toBe("Saudável");
    expect(rotuloSaude(80)).toBe("Saudável");
    expect(rotuloSaude(72)).toBe("Em risco");
    expect(rotuloSaude(50)).toBe("Sob pressão");
    expect(rotuloSaude(12)).toBe("Crítico");
  });
});
