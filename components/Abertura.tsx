import BotaoZap from "@/components/BotaoZap";
import { tituloPadrao } from "@/lib/criativo";
import fotoLogo from "@/assets/img/logo.webp";
/* Recorte da própria foto de capa (assets/img/capa.webp), sem o fundo da academia. */
import fotoBerk from "@/assets/img/recorte.webp";

const FAIXA = ["Treino de coxa com método", "Feito para homens", "Treino online", "Suporte no WhatsApp"];

export default function Abertura() {
  return (
    <header className="abertura">
      <div className="marca">
        <img className="logo" src={fotoLogo.src} width={fotoLogo.width} height={fotoLogo.height} alt="Berk Personal Trainer" />
      </div>

      {/* Cartaz em camadas: parede iluminada, nome gigante, Berk na frente */}
      <div className="palco">
        <div className="fundo" aria-hidden="true"><div className="ripas" /><div className="luz" /></div>
        <p className="cartaz" aria-label="Coxa Pro 30+">
          <span className="coxa" aria-hidden="true">
            {["C", "O", "X", "A"].map((l, i) => <span key={l} style={{ "--i": i } as React.CSSProperties}><b>{l}</b></span>)}
          </span>
        </p>
        <div className="berkao">
          <span className="lado pro" aria-hidden="true"><b>Pro</b></span>
          <span className="lado anos" aria-hidden="true"><b>30+</b></span>
          <div className="corpo">
            <img src={fotoBerk.src} width={fotoBerk.width} height={fotoBerk.height} alt="Berk de short, sorrindo, com as coxas à mostra" fetchPriority="high" />
          </div>
        </div>
        <a className="role" href="#sinais">
          <span>Veja mais</span>
          <i aria-hidden="true" />
        </a>
      </div>

      <div className="dito">
        <h1 id="titulo" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: tituloPadrao }} />
        <p>Treino online para homens que querem coxa definida, com suporte no WhatsApp.<span id="desde" suppressHydrationWarning> A partir de R$&nbsp;147 por mês.</span></p>
        <BotaoZap plano="geral">Falar no WhatsApp</BotaoZap>
      </div>

      <div className="faixa" aria-hidden="true">
        <div className="fita">
          {[0, 1].map((n) => (
            <ul key={n}>{[...FAIXA, ...FAIXA].map((t, i) => <li key={i}>{t}</li>)}</ul>
          ))}
        </div>
      </div>
    </header>
  );
}
