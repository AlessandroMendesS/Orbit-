"use client";

import { useId, useLayoutEffect, useRef, useState } from "react";

export function TextPath({
  texto = "TEXT PATH",
  separador = "   •   ",
  espaco = 0,
  velocidade = 30,
  invertido = true,
  frequenciaOnda = 3,
  alturaOnda = 100,
  fontSize: fontSizeProp = 17,
  letterSpacing: letterSpacingProp = 0,
  fontWeight,
  fontStyle,
  fontFamily: fontFamilyProp,
  corTexto = "#FFFFFF",
  className = "",
  width = "100%",
  height = "100%",
  style,
}) {
  const paraPx = (v, fallback) => {
    if (typeof v === "number") return Number.isFinite(v) ? v : fallback;
    if (typeof v === "string") {
      const n = parseFloat(v);
      return Number.isFinite(n) ? n : fallback;
    }
    return fallback;
  };

  const fontSizePx = paraPx(fontSizeProp, 17);
  const letterSpacingPx = paraPx(letterSpacingProp, 0);
  const fontSize = `${fontSizePx}px`;
  const letterSpacing = `${letterSpacingPx}px`;
  const systemFontStack =
    'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
  const fontFamily = fontFamilyProp || systemFontStack;

  const containerRef = useRef(null);
  const pathDefRef = useRef(null);
  const measureTextRef = useRef(null);
  const measureText2Ref = useRef(null);
  const textPathRef = useRef(null);

  const [tamanhoContainer, setTamanhoContainer] = useState({ w: 800, h: 200 });
  const [larguraUnidadePx, setLarguraUnidadePx] = useState(0);
  const [comprimentoPathPx, setComprimentoPathPx] = useState(0);

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const aplicar = (rawW, rawH) => {
      const w = Math.round(rawW);
      const h = Math.round(rawH);
      if (w <= 0 || h <= 0) return;
      setTamanhoContainer((prev) =>
        Math.abs(prev.w - w) <= 1 && Math.abs(prev.h - h) <= 1 ? prev : { w, h },
      );
    };

    const rect = el.getBoundingClientRect();
    aplicar(rect.width, rect.height);

    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        aplicar(entry.contentRect.width, entry.contentRect.height);
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const reactId = useId();
  const pathId = `tp-${reactId.replace(/[:]/g, "")}-path`;

  const w = tamanhoContainer.w > 0 ? tamanhoContainer.w : 800;
  const h = tamanhoContainer.h > 0 ? tamanhoContainer.h : 200;

  const textoSeguro = texto && texto.length > 0 ? texto : " ";
  const espacoStr = "\u00a0".repeat(Math.max(0, Math.min(20, Math.round(espaco ?? 0))));
  const textoUnidade = textoSeguro + espacoStr + (separador ?? "") + espacoStr;
  const larguraEstimadaPx = Math.max(1, textoUnidade.length * fontSizePx * 0.6);
  const larguraEfetivaPx = larguraUnidadePx > 0 ? larguraUnidadePx : larguraEstimadaPx;

  const cy = h / 2;
  const amplitude = Math.max(0, Math.min(alturaOnda / 2, h / 2 - fontSizePx));
  const ctrlAmp = amplitude * (4 / 3);
  const meioCiclosVisiveis = Math.max(1, Math.round(frequenciaOnda * 2));
  const meiaLargura = w / meioCiclosVisiveis;
  const overflow = Math.max(100, w * 0.3);

  const passosEsquerda = Math.ceil(overflow / meiaLargura);
  const passosDireita = Math.ceil(overflow / meiaLargura);
  const totalPassos = meioCiclosVisiveis + passosEsquerda + passosDireita;
  const xInicio = -passosEsquerda * meiaLargura;
  const sinalInicio = passosEsquerda % 2 === 0 ? -1 : 1;

  let d = `M ${xInicio},${cy}`;
  for (let i = 0; i < totalPassos; i++) {
    const xa = xInicio + i * meiaLargura;
    const xb = xInicio + (i + 1) * meiaLargura;
    const picoY = cy + (i % 2 === 0 ? sinalInicio * ctrlAmp : -sinalInicio * ctrlAmp);
    d +=
      ` C ${xa + meiaLargura / 3},${picoY}` +
      ` ${xb - meiaLargura / 3},${picoY}` +
      ` ${xb},${cy}`;
  }
  const pathEfetivo = d;

  useLayoutEffect(() => {
    const el = pathDefRef.current;
    if (!el) return;
    let len = 0;
    try {
      len = el.getTotalLength();
    } catch {
      len = 0;
    }
    if (!Number.isFinite(len) || len <= 0) return;
    setComprimentoPathPx((prev) => (prev === len ? prev : len));
  }, [pathEfetivo, w, h]);

  useLayoutEffect(() => {
    const medir = () => {
      const a = measureTextRef.current;
      const b = measureText2Ref.current;
      if (!a || !b) return;
      let la = 0;
      let lb = 0;
      try {
        la = a.getComputedTextLength();
        lb = b.getComputedTextLength();
      } catch {
        la = 0;
        lb = 0;
      }
      const periodo = (lb - la) / 2;
      if (!Number.isFinite(periodo) || periodo <= 0) return;
      setLarguraUnidadePx((prev) => (prev === periodo ? prev : periodo));
    };

    medir();
    const fonts = document.fonts;
    if (fonts?.ready) fonts.ready.then(medir);
  }, [textoUnidade, fontSize, letterSpacing, fontFamily, fontWeight, fontStyle]);

  const arcoSeg = 2 * Math.hypot(meiaLargura / 2, ctrlAmp) * 1.15;
  const comprimentoEstimadoPx = totalPassos * Math.max(meiaLargura, arcoSeg);
  const comprimentoEfetivoPx = Math.max(comprimentoPathPx, comprimentoEstimadoPx);
  const repeticoes = Math.min(
    256,
    Math.max(2, Math.ceil(comprimentoEfetivoPx / larguraEfetivaPx) + 3),
  );
  const textoRepetido = textoUnidade.repeat(repeticoes);

  const offsetRef = useRef(0);
  const lastTRef = useRef(null);
  const speedRef = useRef(0);
  const reversedRef = useRef(false);
  const unitWidthRef = useRef(larguraEstimadaPx);

  useLayoutEffect(() => {
    speedRef.current = Math.max(0, velocidade ?? 0) * 5;
    reversedRef.current = invertido;
    unitWidthRef.current = larguraUnidadePx > 0 ? larguraUnidadePx : larguraEstimadaPx;
  }, [velocidade, invertido, larguraUnidadePx, larguraEstimadaPx]);

  useLayoutEffect(() => {
    const el = textPathRef.current;
    if (!el) return;

    lastTRef.current = null;
    let raf = 0;
    let oculto = false;

    const aoVisibilidade = () => {
      oculto = document.visibilityState !== "visible";
      lastTRef.current = null;
    };
    document.addEventListener("visibilitychange", aoVisibilidade);

    const loop = (t) => {
      if (oculto) {
        raf = requestAnimationFrame(loop);
        return;
      }
      if (lastTRef.current == null) lastTRef.current = t;
      const dt = Math.min((t - lastTRef.current) / 1000, 1 / 30);
      lastTRef.current = t;
      const unit = unitWidthRef.current;
      const pps = speedRef.current;
      if (unit > 0 && pps > 0) {
        const dir = reversedRef.current ? 1 : -1;
        let off = offsetRef.current + dir * pps * dt;
        off -= Math.floor(off / unit) * unit;
        offsetRef.current = off;
        el.setAttribute("startOffset", `${off}px`);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", aoVisibilidade);
    };
  }, []);

  const resolverDim = (v, fallback) => {
    if (v == null) return fallback;
    if (typeof v === "number") return `${v}px`;
    return v;
  };

  const estiloMedida = {
    fontSize,
    letterSpacing,
    fontFamily,
    fontWeight,
    fontStyle,
    visibility: "hidden",
    pointerEvents: "none",
  };

  return (
    <div
      ref={containerRef}
      className={className}
      aria-hidden
      style={{
        position: "relative",
        width: resolverDim(width, "100%"),
        height: resolverDim(height, "100%"),
        overflow: "hidden",
        ...style,
      }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={`0 0 ${w} ${h}`}
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid meet"
        style={{ display: "block", width: "100%", height: "100%" }}
      >
        <defs>
          <path ref={pathDefRef} id={pathId} d={pathEfetivo} fill="none" />
        </defs>

        <text ref={measureTextRef} x={0} y={-9999} style={estiloMedida}>
          {textoUnidade.repeat(2)}
        </text>
        <text ref={measureText2Ref} x={0} y={-9999} style={estiloMedida}>
          {textoUnidade.repeat(4)}
        </text>

        <text fill={corTexto} style={{ fontSize, letterSpacing, fontFamily, fontWeight, fontStyle }}>
          <textPath ref={textPathRef} href={`#${pathId}`} xlinkHref={`#${pathId}`}>
            {textoRepetido}
          </textPath>
        </text>
      </svg>
    </div>
  );
}

export default TextPath;
