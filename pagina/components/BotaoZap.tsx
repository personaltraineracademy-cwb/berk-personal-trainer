import { linkWhatsApp } from "@/lib/whatsapp";

export default function BotaoZap({ plano, children }: { plano: string; children: React.ReactNode }) {
  return (
    <a className="botao" data-zap={plano} href={linkWhatsApp(plano)} suppressHydrationWarning>
      {children}
    </a>
  );
}
