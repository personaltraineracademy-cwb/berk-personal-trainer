import fotoRetrato from "@/assets/img/retrato.webp";
import fotoAfundo from "@/assets/img/afundo.webp";

export default function Sobre() {
  return (
    <section className="berk">
      <div className="centro">
        {/* Molduras em hexágono: o mesmo formato do logo */}
        <div className="emblema surge">
          <div className="hex a"><div><img src={fotoRetrato.src} width={fotoRetrato.width} height={fotoRetrato.height} alt="Berk sorrindo, de braços cruzados" loading="lazy" /></div></div>
          <div className="hex b"><div><img src={fotoAfundo.src} width={fotoAfundo.width} height={fotoAfundo.height} alt="Berk no afundo, sorrindo, na academia" loading="lazy" /></div></div>
        </div>
        <div className="fala">
          <h2><span className="h-a">Prazer,</span> <span className="h-b brasa">Berk.</span></h2>
          <p>Meu foco é treino de coxa. Você fala direto comigo, do primeiro oi até a troca de treino.</p>
          <ul className="numeros">
            <li className="surge"><b className="brasa">8+</b><span>anos de foco em coxa</span></li>
            <li className="surge"><b className="brasa">500+</b><span>pessoas treinadas</span></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
