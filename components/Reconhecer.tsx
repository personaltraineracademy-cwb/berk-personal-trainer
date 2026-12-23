const FALAS = [
  { antes: "Você faz leg press e quem sente é a", grito: "lombar." },
  { antes: "Agacha, sobe a carga e", grito: "não sente a coxa." },
  { antes: "Treina há anos com a", grito: "mesma ficha." },
];

export default function Reconhecer() {
  return (
    <section className="reconhecer" id="sinais">
      <div className="centro">
        <h2><span className="h-a">Acontece no</span> <span className="h-b brasa">seu treino?</span></h2>
        <ul className="frases">
          {FALAS.map((f) => (
            <li key={f.grito} className="surge"><span>{f.antes}</span> <strong>{f.grito}</strong></li>
          ))}
        </ul>
        <p className="resposta surge"><b>Mais esforço nem sempre resolve.</b> Antes, vale olhar a ativação, a execução e a progressão.</p>
      </div>
    </section>
  );
}
