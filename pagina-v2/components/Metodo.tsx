import fotoAtivar from "@/assets/img/ativar.webp";
import fotoLevarSangue from "@/assets/img/levar-sangue.webp";
import fotoCarregar from "@/assets/img/carregar.webp";

const ETAPAS = [
  { foto: fotoAtivar, alt: "Berk no afundo sem carga", nome: "Ativar", texto: "Acordar a coxa antes do exercício pesado, para ela participar desde a primeira série." },
  { foto: fotoLevarSangue, alt: "Coxa do Berk em esforço, segurando a barra", nome: "Levar sangue", texto: "Criar o pump no músculo certo. É aqui que você começa a sentir a coxa." },
  { foto: fotoCarregar, alt: "Berk agachando com a barra nas costas", nome: "Carregar", texto: "Subir o peso com a execução no lugar e progressão ao longo das semanas." },
];

export default function Metodo() {
  return (
    <section className="metodo">
      <div className="centro">
        <h2><span className="h-a">A carga é a</span> <span className="h-b brasa">última etapa.</span></h2>
      </div>
      <ol className="trilho" tabIndex={0} aria-label="As três etapas do treino">
        {ETAPAS.map((e) => (
          <li key={e.nome} className="surge">
            <div className="cartao">
              <div className="foto"><img src={e.foto.src} width={e.foto.width} height={e.foto.height} alt={e.alt} loading="lazy" /></div>
              <h3>{e.nome}</h3>
            </div>
            <div className="nivel" aria-hidden="true"><i /><i /><i /></div>
            <p>{e.texto}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
