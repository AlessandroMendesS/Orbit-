"use client";

export function ehDispositivoFraco() {
  if (typeof window === "undefined") return false;
  const nucleos = navigator.hardwareConcurrency ?? 8;
  const memoria = navigator.deviceMemory ?? 8;
  const economizarDados = navigator.connection?.saveData === true;
  return nucleos <= 2 || memoria <= 2 || economizarDados;
}
