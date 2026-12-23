import BotaoZap from "@/components/BotaoZap";

export default function Planos() {
  return (
    <section className="secao centro" id="planos">
      <h2 className="surge">Quanto acompanhamento você quer?</h2>
      <div className="planos" id="listaPlanos" suppressHydrationWarning>
        <article className="plano">
          <div className="topo"><h3>Smart</h3><p className="preco"><small>R$</small> 147<small>/mês</small></p></div>
          <ul className="itens">
            <li>Treino personalizado com foco em coxa</li>
            <li>Suporte no WhatsApp</li>
            <li>Chamada de avaliação inicial</li>
          </ul>
          <BotaoZap plano="Smart">Falar sobre o Smart</BotaoZap>
        </article>
        <article className="plano premium">
          <div className="topo"><h3>Premium</h3><p className="preco"><small>R$</small> 197<small>/mês</small></p></div>
          <ul className="itens">
            <li>Treino personalizado com foco em coxa</li>
            <li>Suporte no WhatsApp</li>
            <li>Chamada de vídeo no início e a cada troca de treino</li>
            <li>Correção de execução por vídeo</li>
            <li>Acesso ao Grupo VIP</li>
          </ul>
          <BotaoZap plano="Premium">Falar sobre o Premium</BotaoZap>
        </article>
      </div>
    </section>
  );
}
