import { OrbitWordmark } from "@/components/ui/orbit-mark";
import { Reveal } from "@/components/ui/reveal";
import { TextRoll } from "@/components/ui/text-roll";
import { LINKS_RODAPE } from "@/lib/landing-data";

const STACK = ["Next.js", "React", "Tailwind", "Supabase", "Vercel"];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-hairline px-5 pb-10 pt-20 sm:px-8">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 bottom-[-14rem] h-[28rem] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(167,139,250,0.16),transparent_70%)]" />
      </div>

      <div className="mx-auto w-full max-w-6xl">
        <nav aria-label="Footer">
          <ul className="flex flex-col gap-1">
            {LINKS_RODAPE.map((link, index) => (
              <li key={link.nome}>
                <Reveal atraso={index * 0.05} y={18}>
                  <a
                    href={link.href}
                    className="flex items-baseline gap-4 py-1 text-slate transition-colors duration-300 hover:text-chalk"
                  >
                    <span className="w-8 shrink-0 label-mono text-slate">
                      {String(index).padStart(2, "0")}
                    </span>
                    <TextRoll
                      centrado
                      className="text-[13vw] font-semibold uppercase leading-[0.85] tracking-[-0.045em] sm:text-[5.5rem]"
                    >
                      {link.nome}
                    </TextRoll>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-20 flex flex-col gap-6 border-t border-hairline pt-8 sm:flex-row sm:items-center sm:justify-between">
          <OrbitWordmark />

          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {STACK.map((item) => (
              <li key={item} className="label-mono text-slate">
                {item}
              </li>
            ))}
          </ul>

          <p className="label-mono text-slate">© 2026 ORBIT</p>
        </div>
      </div>
    </footer>
  );
}
