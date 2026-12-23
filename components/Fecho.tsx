import BotaoZap from "@/components/BotaoZap";
import fotoAponta from "@/assets/img/aponta.webp";

export default function Fecho() {
  return (
    <section className="fecho">
      <div className="centro">
        <div className="convite surge">
          <h2><span className="h-a">Me conta onde o seu treino</span> <span className="h-b brasa">trava.</span></h2>
          <p>A mensagem já vai começada. É só completar e enviar.</p>
        </div>
        <div className="aponta surge">
          <div className="cena"><div className="moldura"><img src={fotoAponta.src} width={fotoAponta.width} height={fotoAponta.height} alt="Berk sorrindo e apontando para baixo, na direção do botão" loading="lazy" /></div></div>
          <BotaoZap plano="geral">Falar no WhatsApp</BotaoZap>
        </div>
      </div>
    </section>
  );
}
