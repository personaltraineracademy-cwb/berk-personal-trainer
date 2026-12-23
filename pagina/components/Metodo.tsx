import fotoAtivar from "@/assets/img/ativar.webp";
import fotoLevarSangue from "@/assets/img/levar-sangue.webp";
import fotoCarregar from "@/assets/img/carregar.webp";

export default function Metodo() {
  return (
    <section className="secao">
      <h2 className="centro surge">A carga é a última etapa.</h2>
      <ol className="trilho" tabIndex={0} aria-label="As três etapas do treino">
        <li><div className="foto"><img src={fotoAtivar.src} width={fotoAtivar.width} height={fotoAtivar.height} alt="Berk no afundo sem carga" loading="lazy" /></div><h3>Ativar</h3><p className="suave">Acordar a coxa antes do exercício pesado, para ela participar desde a primeira série.</p></li>
        <li><div className="foto"><img src={fotoLevarSangue.src} width={fotoLevarSangue.width} height={fotoLevarSangue.height} alt="Coxa do Berk em esforço, segurando a barra" loading="lazy" /></div><h3>Levar sangue</h3><p className="suave">Criar o pump no músculo certo. É aqui que você começa a sentir a coxa.</p></li>
        <li><div className="foto"><img src={fotoCarregar.src} width={fotoCarregar.width} height={fotoCarregar.height} alt="Berk agachando com a barra nas costas" loading="lazy" /></div><h3>Carregar</h3><p className="suave">Subir o peso com a execução no lugar e progressão ao longo das semanas.</p></li>
      </ol>
    </section>
  );
}
