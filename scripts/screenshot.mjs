import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const URL_BASE = process.argv[2] ?? "http://localhost:3000";
const DIR_SAIDA = ".screenshots";

const SECOES = [
  ["01-hero", "#top"],
  ["02-health", "#health"],
  ["03-progress", "#progress"],
  ["04-dependencies", "#dependencies"],
  ["05-realtime", "#realtime"],
  ["06-team", "#team"],
  ["07-transit", "#transit"],
  ["08-preview", "#preview"],
  ["09-launch", "#launch"],
];

await mkdir(DIR_SAIDA, { recursive: true });

const browser = await chromium.launch();
const pagina = await browser.newPage({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 2,
});

pagina.on("console", (mensagem) => {
  if (mensagem.type() === "error") console.error("console:", mensagem.text());
});
pagina.on("pageerror", (erro) => console.error("pageerror:", erro.message));

await pagina.goto(URL_BASE, { waitUntil: "networkidle" });
await pagina.waitForTimeout(2500);

for (const [nome, seletor] of SECOES) {
  await pagina.evaluate((alvo) => {
    document.querySelector(alvo)?.scrollIntoView({ block: "start" });
  }, seletor);
  await pagina.waitForTimeout(3000);
  await pagina.screenshot({ path: `${DIR_SAIDA}/${nome}.png` });
  console.log(`capturado ${nome}`);
}

await pagina.setViewportSize({ width: 390, height: 844 });
await pagina.evaluate(() => window.scrollTo(0, 0));
await pagina.waitForTimeout(2000);

for (const [nome, seletor] of [
  ["mobile-hero", "#top"],
  ["mobile-health", "#health"],
  ["mobile-dependencies", "#dependencies"],
  ["mobile-preview", "#preview"],
]) {
  await pagina.evaluate((alvo) => {
    document.querySelector(alvo)?.scrollIntoView({ block: "start" });
  }, seletor);
  await pagina.waitForTimeout(2500);
  await pagina.screenshot({ path: `${DIR_SAIDA}/${nome}.png` });
  console.log(`capturado ${nome}`);
}

await browser.close();
