"use client";

import { motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useState } from "react";

import { LaunchButton } from "@/components/ui/button";
import { CommandMenu } from "@/components/ui/command-menu";
import { OrbitWordmark } from "@/components/ui/orbit-mark";
import { TextRoll } from "@/components/ui/text-roll";
import { LINKS_NAV } from "@/lib/landing-data";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const { scrollY } = useScroll();
  const [condensed, setCondensed] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setCondensed(latest > 24);
  });

  return (
    <>
      <ScrollProgress />

      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6"
      >
        <div
          className={cn(
            "mx-auto flex h-14 w-full max-w-6xl items-center gap-6 rounded-full border px-4 transition-all duration-500 ease-orbit sm:px-5",
            condensed
              ? "max-w-4xl border-hairline bg-ink-raised/80 backdrop-blur-xl"
              : "border-transparent bg-transparent",
          )}
        >
          <a href="#top" className="shrink-0" aria-label="ORBIT home">
            <OrbitWordmark />
          </a>

          <nav aria-label="Main" className="ml-2 hidden items-center gap-1 md:flex">
            {LINKS_NAV.map((link) => (
              <a
                key={link.nome}
                href={link.href}
                className="rounded-full px-3 py-2 text-[13px] font-medium tracking-tight text-ash transition-colors duration-300 hover:text-chalk"
              >
                <TextRoll centrado>{link.nome}</TextRoll>
              </a>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2.5">
            <CommandMenu />
            <LaunchButton className="h-9 px-4" icone={false}>
              Lançar Orbit
            </LaunchButton>
          </div>
        </div>
      </motion.header>
    </>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-60 h-px origin-left bg-gradient-to-r from-data-violet via-data-cyan to-data-pink"
    />
  );
}
