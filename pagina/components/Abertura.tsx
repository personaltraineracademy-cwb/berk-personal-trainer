import BotaoZap from "@/components/BotaoZap";
import fotoLogo from "@/assets/img/logo.webp";
import fotoCapa from "@/assets/img/capa.webp";

export default function Abertura() {
  return (
    <header className="abertura">
      <img className="logo" src={fotoLogo.src} width={fotoLogo.width} height={fotoLogo.height} alt="Berk Personal Trainer" />
      <div className="foto"><img src={fotoCapa.src} width={fotoCapa.width} height={fotoCapa.height} alt="Berk na academia, de short, com as coxas à mostra" fetchPriority="high" /></div>
      <div className="dito">
        <h1 id="titulo" suppressHydrationWarning>Treino de coxa com método, feito para o seu corpo.</h1>
        <p>Treino online para homens que querem coxa definida, com suporte no WhatsApp.<span id="desde" suppressHydrationWarning> A partir de R$ 147 por mês.</span></p>
        <BotaoZap plano="geral">Falar no WhatsApp</BotaoZap>
      </div>
    </header>
  );
}
