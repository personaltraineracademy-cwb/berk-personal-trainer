import fotoRetrato from "@/assets/img/retrato.webp";
import fotoAfundo from "@/assets/img/afundo.webp";

export default function Sobre() {
  return (
    <section className="secao centro berk">
      <div className="colagem">
        <div className="foto a"><img src={fotoRetrato.src} width={fotoRetrato.width} height={fotoRetrato.height} alt="Berk sorrindo, de braços cruzados" loading="lazy" /></div>
        <div className="foto b"><img src={fotoAfundo.src} width={fotoAfundo.width} height={fotoAfundo.height} alt="Berk no afundo, sorrindo, na academia" loading="lazy" /></div>
      </div>
      <div className="fala">
        <h2 className="surge">Prazer, Berk.</h2>
        <p className="suave">Meu foco é treino de coxa. Você fala direto comigo, do primeiro oi até a troca de treino.</p>
        <div className="numeros">
          <div><b>8+</b><span className="suave">anos de foco em coxa</span></div>
          <div><b>500+</b><span className="suave">pessoas treinadas</span></div>
        </div>
      </div>
    </section>
  );
}
