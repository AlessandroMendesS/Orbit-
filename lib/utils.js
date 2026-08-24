import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...entradas) {
  return twMerge(clsx(entradas));
}

export function limitar(valor, minimo, maximo) {
  return Math.min(Math.max(valor, minimo), maximo);
}

export function formatarNumero(valor, casas = 0) {
  return valor.toFixed(casas);
}
