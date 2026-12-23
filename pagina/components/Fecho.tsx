import BotaoZap from "@/components/BotaoZap";
import fotoAponta from "@/assets/img/aponta.webp";

export default function Fecho() {
  return (
    <section className="secao centro fecho">
      <h2 className="surge">Me conta onde o seu treino trava.</h2>
      <p className="suave">A mensagem já vai começada. É só completar e enviar.</p>
      <div className="foto"><img src={fotoAponta.src} width={fotoAponta.width} height={fotoAponta.height} alt="Berk sorrindo e apontando para baixo, na direção do botão" loading="lazy" /></div>
      <BotaoZap plano="geral">Falar no WhatsApp</BotaoZap>
    </section>
  );
}
