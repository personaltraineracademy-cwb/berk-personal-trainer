import type { Metadata, Viewport } from "next";
import { Anybody, Instrument_Sans } from "next/font/google";
import "./globals.css";

// Anybody tem eixos de largura e peso: o título do método "ganha carga" a cada etapa.
const display = Anybody({ subsets: ["latin"], axes: ["wdth"], variable: "--display", display: "swap" });
const texto = Instrument_Sans({ subsets: ["latin"], variable: "--texto", display: "swap" });

export const metadata: Metadata = {
  title: "Coxa Pro 30+ | Berk Personal Trainer",
  description: "Treino de coxa personalizado para homens, com suporte do Berk no WhatsApp. A partir de R$ 147 por mês.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#11141B",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${texto.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("js")' }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
