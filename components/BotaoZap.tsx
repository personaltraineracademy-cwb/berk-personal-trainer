import { linkWhatsApp } from "@/lib/whatsapp";

export default function BotaoZap({ plano, children }: { plano: string; children: React.ReactNode }) {
  return (
    <a className="botao" data-zap={plano} href={linkWhatsApp(plano)} suppressHydrationWarning>
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" d="M3 21l1.6-4.4A9 9 0 1 1 7.6 19.500z" />
        <path fill="currentColor" d="M8.6 7.700c.3-.3.900-.4 1.100 0l1 2.200c.1.200 0 .5-.6 1.200.8 1.500 1.900 2.500 3.400 3.200.6-.7.800-1 1.100-.9l2.100 1c.3.200.1 1.200-.5 1.700-.8.700-2 .9-3.500.3-2.700-1-4.900-3.400-5.400-5.200-.3-1.300.4-2.600 1.300-3.500z" />
      </svg>
      {children}
    </a>
  );
}
