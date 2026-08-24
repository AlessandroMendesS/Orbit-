import { GhostButton, LaunchButton } from "@/components/ui/button";
import { OrbitMark } from "@/components/ui/orbit-mark";
import { Reveal } from "@/components/ui/reveal";

export function FinalCta() {
  return (
    <section
      id="launch"
      className="relative overflow-hidden border-t border-hairline px-5 py-32 sm:px-8 sm:py-40"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 orbit-grid [mask-image:radial-gradient(90%_70%_at_50%_50%,black,transparent_72%)]" />
        <div className="absolute left-1/2 top-1/2 size-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-data-violet/16 blur-[140px]" />
      </div>

      <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
        <Reveal>
          <OrbitMark className="size-10 text-chalk" />
        </Reveal>

        <Reveal atraso={0.08}>
          <h2 className="mt-8 text-balance text-4xl font-medium leading-[1.02] tracking-[-0.045em] sm:text-6xl">
            <span className="bg-gradient-to-b from-chalk via-chalk to-chalk/55 bg-clip-text text-transparent">
              Pare de adivinhar onde o projeto está.
            </span>
          </h2>
        </Reveal>

        <Reveal atraso={0.16}>
          <p className="mt-6 max-w-lg text-pretty text-[15px] leading-relaxed text-ash">
            Crie um projeto, adicione algumas tarefas, ligue as dependências. O ORBIT faz a
            interpretação — ao vivo, para todo mundo.
          </p>
        </Reveal>

        <Reveal atraso={0.24}>
          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
            <LaunchButton href="#launch" className="h-13 px-7">
              Lançar Orbit
            </LaunchButton>
            <GhostButton href="#preview" className="h-13">
              Explorar o dashboard
            </GhostButton>
          </div>
        </Reveal>

        <Reveal atraso={0.32}>
          <ul className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-2">
            {["Grátis na beta", "Sem cartão", "Deploy na Vercel"].map((item) => (
              <li key={item} className="flex items-center gap-2 label-mono text-slate">
                <span aria-hidden className="size-1 rounded-full bg-data-mint" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
