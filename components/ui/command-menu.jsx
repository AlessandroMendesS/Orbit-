"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Command, Search } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { cn } from "@/lib/utils";

const COMANDOS = [
  { id: "health", rotulo: "Saúde do Projeto", dica: "Seção", alvo: "#health" },
  { id: "progress", rotulo: "Progresso das Tarefas", dica: "Seção", alvo: "#progress" },
  { id: "dependencies", rotulo: "Dependências", dica: "Seção", alvo: "#dependencies" },
  { id: "realtime", rotulo: "Atividade em Tempo Real", dica: "Seção", alvo: "#realtime" },
  { id: "team", rotulo: "Presença da Equipe", dica: "Seção", alvo: "#team" },
  { id: "global", rotulo: "Presença Global", dica: "Seção", alvo: "#global" },
  { id: "preview", rotulo: "Preview do Dashboard", dica: "Seção", alvo: "#preview" },
  { id: "launch", rotulo: "Lançar Orbit", dica: "Ação", alvo: "#launch" },
];

export function CommandMenu() {
  const [aberto, setAberto] = useState(false);
  const [busca, setBusca] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef(null);

  const resultados = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    if (!termo) return COMANDOS;
    return COMANDOS.filter((comando) => comando.rotulo.toLowerCase().includes(termo));
  }, [busca]);

  const fechar = useCallback(() => {
    setAberto(false);
    setBusca("");
    setCursor(0);
  }, []);

  const executar = useCallback(
    (comando) => {
      if (!comando) return;
      fechar();
      document.querySelector(comando.alvo)?.scrollIntoView({ behavior: "smooth" });
    },
    [fechar],
  );

  useEffect(() => {
    const aoTeclar = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setAberto((prev) => !prev);
        return;
      }
      if (event.key === "Escape") fechar();
    };

    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, [fechar]);

  useEffect(() => {
    if (!aberto) return;
    const timeout = setTimeout(() => inputRef.current?.focus(), 40);
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(timeout);
      document.body.style.overflow = "";
    };
  }, [aberto]);

  const aoTeclarLista = (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setCursor((prev) => (prev + 1) % Math.max(resultados.length, 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setCursor((prev) => (prev - 1 + resultados.length) % Math.max(resultados.length, 1));
    } else if (event.key === "Enter") {
      event.preventDefault();
      executar(resultados[cursor]);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setAberto(true)}
        aria-label="Abrir menu de comandos"
        className={cn(
          "group hidden h-9 items-center gap-2 rounded-full border border-hairline px-3",
          "text-ash transition-colors duration-300 hover:border-hairline-strong hover:text-chalk md:flex",
        )}
      >
        <Search className="size-3.5" aria-hidden />
        <span className="label-mono">Buscar</span>
        <kbd className="ml-1 flex items-center gap-0.5 rounded border border-hairline bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-slate">
          <Command className="size-2.5" aria-hidden />K
        </kbd>
      </button>

      <AnimatePresence>
        {aberto ? (
          <motion.div
            className="fixed inset-0 z-100 flex items-start justify-center px-4 pt-[16vh]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div
              className="absolute inset-0 bg-ink-sunken/70 backdrop-blur-md"
              onClick={fechar}
              aria-hidden
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Menu de comandos"
              className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-hairline-strong bg-ink-raised/95 shadow-[0_40px_120px_-40px_rgba(0,0,0,1)]"
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onKeyDown={aoTeclarLista}
            >
              <div className="flex items-center gap-3 border-b border-hairline px-4">
                <Search className="size-4 text-slate" aria-hidden />
                <input
                  ref={inputRef}
                  value={busca}
                  onChange={(event) => {
                    setBusca(event.target.value);
                    setCursor(0);
                  }}
                  placeholder="Ir para uma seção…"
                  className="h-12 w-full bg-transparent text-sm text-chalk outline-none placeholder:text-slate"
                />
                <kbd className="rounded border border-hairline px-1.5 py-0.5 font-mono text-[10px] text-slate">
                  ESC
                </kbd>
              </div>

              <ul className="max-h-72 overflow-y-auto p-2">
                {resultados.length === 0 ? (
                  <li className="px-3 py-8 text-center text-sm text-slate">Nenhum resultado</li>
                ) : (
                  resultados.map((comando, indice) => (
                    <li key={comando.id}>
                      <button
                        type="button"
                        onClick={() => executar(comando)}
                        onMouseEnter={() => setCursor(indice)}
                        className={cn(
                          "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                          indice === cursor ? "bg-white/[0.06] text-chalk" : "text-ash",
                        )}
                      >
                        <span className="flex-1 text-sm tracking-tight">{comando.rotulo}</span>
                        <span className="label-mono text-slate">{comando.dica}</span>
                        <ArrowRight
                          className={cn(
                            "size-3.5 transition-opacity",
                            indice === cursor ? "opacity-100" : "opacity-0",
                          )}
                          aria-hidden
                        />
                      </button>
                    </li>
                  ))
                )}
              </ul>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
