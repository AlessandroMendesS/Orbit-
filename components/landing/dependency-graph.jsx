"use client";

import { motion, useInView } from "framer-motion";
import { Check, Loader, Lock } from "lucide-react";
import { useCallback, useLayoutEffect, useMemo, useRef, useState } from "react";

import { EASE } from "@/components/ui/reveal";
import { PriorityTag, StatusBadge } from "@/components/ui/status-badge";
import { CORES_DADOS, TAREFAS_DEPENDENCIA, META_STATUS } from "@/lib/landing-data";
import { motivosBloqueio } from "@/lib/orbit-rules";
import { cn } from "@/lib/utils";

const ICONE_STATUS = {
  done: Check,
  progress: Loader,
  blocked: Lock,
  todo: Loader,
};

function anterioresDe(id, tarefasPorId, vistos = new Set()) {
  const tarefa = tarefasPorId.get(id);
  if (!tarefa) return vistos;
  for (const idDependencia of tarefa.bloqueadaPor ?? []) {
    if (vistos.has(idDependencia)) continue;
    vistos.add(idDependencia);
    anterioresDe(idDependencia, tarefasPorId, vistos);
  }
  return vistos;
}

export function DependencyGraph() {
  const containerRef = useRef(null);
  const nodeRefs = useRef(new Map());
  const [arestas, setArestas] = useState([]);
  const [tamanho, setTamanho] = useState({ width: 0, height: 0 });
  const [hovered, setHovered] = useState(null);

  const inView = useInView(containerRef, { once: true, margin: "-12% 0px -12% 0px" });

  const tarefasPorId = useMemo(
    () => new Map(TAREFAS_DEPENDENCIA.map((tarefa) => [tarefa.id, tarefa])),
    [],
  );

  const destacados = useMemo(() => {
    if (!hovered) return null;
    const cadeia = anterioresDe(hovered, tarefasPorId);
    cadeia.add(hovered);
    return cadeia;
  }, [hovered, tarefasPorId]);

  const medir = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const bounds = container.getBoundingClientRect();
    setTamanho({ width: bounds.width, height: bounds.height });

    const proximas = [];

    for (const tarefa of TAREFAS_DEPENDENCIA) {
      const elAlvo = nodeRefs.current.get(tarefa.id);
      if (!elAlvo) continue;
      const alvo = elAlvo.getBoundingClientRect();

      for (const idDependencia of tarefa.bloqueadaPor ?? []) {
        const elOrigem = nodeRefs.current.get(idDependencia);
        if (!elOrigem) continue;
        const origem = elOrigem.getBoundingClientRect();

        const horizontal = alvo.left - origem.right > 12;

        const from = horizontal
          ? { x: origem.right - bounds.left, y: origem.top + origem.height / 2 - bounds.top }
          : { x: origem.left + origem.width / 2 - bounds.left, y: origem.bottom - bounds.top };

        const to = horizontal
          ? { x: alvo.left - bounds.left, y: alvo.top + alvo.height / 2 - bounds.top }
          : { x: alvo.left + alvo.width / 2 - bounds.left, y: alvo.top - bounds.top };

        const d = horizontal
          ? `M ${from.x},${from.y} C ${from.x + (to.x - from.x) / 2},${from.y} ${
              from.x + (to.x - from.x) / 2
            },${to.y} ${to.x},${to.y}`
          : `M ${from.x},${from.y} C ${from.x},${from.y + (to.y - from.y) / 2} ${to.x},${
              from.y + (to.y - from.y) / 2
            } ${to.x},${to.y}`;

        proximas.push({
          id: `${idDependencia}->${tarefa.id}`,
          from: idDependencia,
          to: tarefa.id,
          d,
          resolved: tarefasPorId.get(idDependencia)?.status === "done",
          endpoint: to,
        });
      }
    }

    setArestas(proximas);
  }, [tarefasPorId]);

  useLayoutEffect(() => {
    medir();

    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => medir());
    if (containerRef.current) observer.observe(containerRef.current);
    for (const node of nodeRefs.current.values()) observer.observe(node);

    window.addEventListener("resize", medir);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", medir);
    };
  }, [medir]);

  const registrarNo = (id) => (element) => {
    if (element) nodeRefs.current.set(id, element);
    else nodeRefs.current.delete(id);
  };

  return (
    <div
      ref={containerRef}
      className="relative grid gap-x-11 gap-y-5 md:grid-cols-4"
      onMouseLeave={() => setHovered(null)}
    >
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
        viewBox={`0 0 ${Math.max(tamanho.width, 1)} ${Math.max(tamanho.height, 1)}`}
      >
        {arestas.map((aresta, index) => {
          const esmaecido =
            destacados && !(destacados.has(aresta.from) && destacados.has(aresta.to));
          const cor = aresta.resolved ? CORES_DADOS.mint : CORES_DADOS.coral;

          return (
            <g key={aresta.id} style={{ opacity: esmaecido ? 0.18 : 1, transition: "opacity 300ms" }}>
              <motion.path
                d={aresta.d}
                fill="none"
                stroke={cor}
                strokeWidth={2}
                strokeOpacity={aresta.resolved ? 0.85 : 0.6}
                style={undefined}
                initial={{ pathLength: 0 }}
                animate={inView ? { pathLength: 1 } : {}}
                transition={{ duration: 1, delay: 0.35 + index * 0.14, ease: EASE }}
              />
              <motion.circle
                cx={aresta.endpoint.x}
                cy={aresta.endpoint.y}
                r={3}
                fill={cor}
                initial={{ opacity: 0, scale: 0 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 1.2 + index * 0.14, ease: EASE }}
                style={{ transformOrigin: `${aresta.endpoint.x}px ${aresta.endpoint.y}px` }}
              />
              {inView ? (
                <circle r="4" fill={cor}>
                  <animateMotion dur={`${2.4 + index * 0.35}s`} repeatCount="indefinite" path={aresta.d} />
                </circle>
              ) : null}
            </g>
          );
        })}
      </svg>

      {[0, 1, 2, 3].map((coluna) => (
        <div key={coluna} className="relative z-10 flex flex-col gap-4">
          {TAREFAS_DEPENDENCIA.filter((tarefa) => tarefa.coluna === coluna).map((tarefa, index) => (
            <NoTarefa
              key={tarefa.id}
              ref={registrarNo(tarefa.id)}
              tarefa={tarefa}
              index={coluna * 2 + index}
              inView={inView}
              esmaecido={Boolean(destacados && !destacados.has(tarefa.id))}
              motivos={motivosBloqueio(tarefa, TAREFAS_DEPENDENCIA)}
              onHover={() => setHovered(tarefa.id)}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

function NoTarefa({ ref, tarefa, index, inView, esmaecido, motivos, onHover }) {
  const meta = META_STATUS[tarefa.status];
  const Icone = ICONE_STATUS[tarefa.status];
  const estaBloqueada = tarefa.status === "blocked";

  return (
    <motion.div
      ref={ref}
      onMouseEnter={onHover}
      initial={{ opacity: 0, y: 18, scale: 0.97 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: EASE }}
      className={cn(
        "group relative rounded-2xl border bg-ink-raised/80 p-4 backdrop-blur-xl transition-all duration-300",
        esmaecido ? "opacity-35" : "opacity-100",
      )}
      style={{
        borderColor: `color-mix(in oklab, ${meta.cor} 22%, rgba(255,255,255,0.07))`,
        boxShadow: esmaecido ? "none" : `0 20px 50px -40px ${meta.cor}`,
      }}
    >
      <div className="flex items-center gap-2">
        <span
          aria-hidden
          className="flex size-6 shrink-0 items-center justify-center rounded-full border"
          style={{
            color: meta.cor,
            borderColor: `color-mix(in oklab, ${meta.cor} 35%, transparent)`,
            backgroundColor: `color-mix(in oklab, ${meta.cor} 10%, transparent)`,
          }}
        >
          <Icone className={cn("size-3", tarefa.status === "progress" && "animate-spin")} />
        </span>
        <span className="truncate text-[13px] font-medium tracking-tight text-chalk">
          {tarefa.titulo}
        </span>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        <StatusBadge status={tarefa.status} pulso={tarefa.status === "progress"} />
        <PriorityTag prioridade={tarefa.prioridade} />
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-hairline pt-2.5 label-mono text-slate">
        <span>{tarefa.dono}</span>
        <span>{tarefa.prazo}</span>
      </div>

      {estaBloqueada && motivos.length > 0 ? (
        <div
          className="pointer-events-none absolute -top-2 left-1/2 z-30 w-max max-w-[15rem] -translate-x-1/2 -translate-y-full rounded-lg border px-2.5 py-1.5 opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100"
          style={{
            borderColor: `color-mix(in oklab, ${CORES_DADOS.coral} 35%, transparent)`,
            backgroundColor: "rgba(5,5,6,0.95)",
          }}
        >
          <p className="label-mono" style={{ color: CORES_DADOS.coral }}>
            Aguardando {motivos.join(" · ")}
          </p>
        </div>
      ) : null}
    </motion.div>
  );
}
