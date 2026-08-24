"use client";

import { useEffect, useRef } from "react";

import { CORES_DADOS } from "@/lib/landing-data";

const ORBS = [
  { cor: CORES_DADOS.violet, raio: 22, tamanho: 2.4, fase: 0 },
  { cor: CORES_DADOS.cyan, raio: 36, tamanho: 1.9, fase: 1.6 },
  { cor: CORES_DADOS.pink, raio: 50, tamanho: 1.6, fase: 3.1 },
];

export function OrbitCursor() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    document.documentElement.classList.add("orbit-cursor");

    let largura = 0;
    let altura = 0;
    let dpr = 1;
    let raf = 0;
    let rodando = true;
    let ultimo = 0;
    let sobreClicavel = false;

    const mouse = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      tx: window.innerWidth / 2,
      ty: window.innerHeight / 2,
    };

    const orbs = ORBS.map((orb) => ({
      ...orb,
      x: mouse.x,
      y: mouse.y,
      angulo: orb.fase,
    }));

    const redimensionar = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      largura = window.innerWidth;
      altura = window.innerHeight;
      canvas.width = Math.floor(largura * dpr);
      canvas.height = Math.floor(altura * dpr);
      canvas.style.width = `${largura}px`;
      canvas.style.height = `${altura}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const aoMover = (event) => {
      mouse.tx = event.clientX;
      mouse.ty = event.clientY;
      const alvo = event.target;
      sobreClicavel = Boolean(
        alvo?.closest?.("a, button, [role='button'], input, textarea, select, label"),
      );
    };

    const aoVisibilidade = () => {
      rodando = document.visibilityState === "visible";
      if (rodando) {
        ultimo = 0;
        raf = requestAnimationFrame(tick);
      }
    };

    const tick = (t) => {
      if (!rodando) return;
      if (ultimo === 0) ultimo = t;
      const dt = Math.min((t - ultimo) / 1000, 0.05);
      ultimo = t;

      mouse.x += (mouse.tx - mouse.x) * Math.min(1, dt * 22);
      mouse.y += (mouse.ty - mouse.y) * Math.min(1, dt * 22);

      ctx.clearRect(0, 0, largura, altura);

      for (const orb of orbs) {
        orb.angulo += dt * 0.9;
        const alvoX = mouse.x + Math.cos(orb.angulo) * orb.raio;
        const alvoY = mouse.y + Math.sin(orb.angulo) * orb.raio * 0.58;
        orb.x += (alvoX - orb.x) * Math.min(1, dt * 10);
        orb.y += (alvoY - orb.y) * Math.min(1, dt * 10);

        ctx.beginPath();
        ctx.moveTo(mouse.x, mouse.y);
        ctx.lineTo(orb.x, orb.y);
        ctx.strokeStyle = orb.cor;
        ctx.globalAlpha = 0.22;
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.tamanho, 0, Math.PI * 2);
        ctx.fillStyle = orb.cor;
        ctx.globalAlpha = 0.9;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      const anel = sobreClicavel ? 14 : 10;
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, anel, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(244,244,245,0.85)";
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, 2.4, 0, Math.PI * 2);
      ctx.fillStyle = "#f4f4f5";
      ctx.fill();

      raf = requestAnimationFrame(tick);
    };

    redimensionar();
    window.addEventListener("resize", redimensionar, { passive: true });
    window.addEventListener("pointermove", aoMover, { passive: true });
    document.addEventListener("visibilitychange", aoVisibilidade);
    raf = requestAnimationFrame(tick);

    return () => {
      rodando = false;
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("orbit-cursor");
      window.removeEventListener("resize", redimensionar);
      window.removeEventListener("pointermove", aoMover);
      document.removeEventListener("visibilitychange", aoVisibilidade);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[80] hidden md:block"
    />
  );
}
