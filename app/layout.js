import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "ORBIT — Inteligência de Projeto em Tempo Real",
  description:
    "O ORBIT lê prazos, dependências e prioridades para dizer o que está bloqueado, o que atrasou e o que merece atenção agora — recalculado ao vivo para toda a equipe.",
  metadataBase: new URL("https://orbit.vercel.app"),
  openGraph: {
    title: "ORBIT — Inteligência de Projeto em Tempo Real",
    description: "Todo projeto tem um pulso. O ORBIT torna isso visível, em tempo real.",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#08080a",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-ink text-chalk">{children}</body>
    </html>
  );
}
