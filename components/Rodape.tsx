import fotoLogo from "@/assets/img/logo.webp";
import { linkWhatsApp } from "@/lib/whatsapp";

export default function Rodape() {
  return (
    <footer className="rodape">
      <div className="rodape-topo">
        <img className="logo" src={fotoLogo.src} width={fotoLogo.width} height={fotoLogo.height} alt="Berk Personal Trainer" loading="lazy" />
        <p>Treino de coxa online, com suporte no WhatsApp.</p>
        <nav aria-label="Rodapé">
          <a href="#planos">Planos</a>
          <a data-zap="geral" href={linkWhatsApp("geral")} suppressHydrationWarning>WhatsApp</a>
          <a href="#">Voltar ao topo</a>
        </nav>
      </div>
      <div className="assinatura">
        <p>© 2026 Berk Personal Trainer. Todos os direitos reservados.</p>
        <p>Desenvolvido por <a href="https://wenorthclub.com.br/" target="_blank" rel="noopener">WeNorth Club</a></p>
      </div>
    </footer>
  );
}
