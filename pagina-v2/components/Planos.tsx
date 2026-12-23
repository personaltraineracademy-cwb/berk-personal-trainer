import BotaoZap from "@/components/BotaoZap";

export default function Planos() {
  return (
    <section className="oferta" id="planos">
      <div className="centro">
      <h2><span className="h-a">Quanto acompanhamento</span> <span className="h-b brasa">você quer?</span></h2>
      <div className="planos" id="listaPlanos" suppressHydrationWarning>
        <article className="plano surge">
          <div className="topo"><h3>Smart</h3><p className="preco"><small>R$</small> 147<small>/mês</small></p></div>
          <ul className="itens">
            <li>Treino personalizado com foco em coxa</li>
            <li>Suporte no WhatsApp</li>
            <li>Chamada de avaliação inicial</li>
          </ul>
          <BotaoZap plano="Smart">Falar sobre o Smart</BotaoZap>
        </article>
        <article className="plano premium surge">
          <div className="topo"><h3>Premium</h3><p className="preco"><small>R$</small> 197<small>/mês</small></p></div>
          <ul className="itens">
            <li>Treino personalizado com foco em coxa</li>
            <li>Suporte no WhatsApp</li>
            <li className="extra">Chamada de vídeo no início e a cada troca de treino</li>
            <li className="extra">Correção de execução por vídeo</li>
            <li className="extra">Acesso ao Grupo VIP</li>
          </ul>
          <BotaoZap plano="Premium">Falar sobre o Premium</BotaoZap>
        </article>
      </div>
      </div>
    </section>
  );
}
