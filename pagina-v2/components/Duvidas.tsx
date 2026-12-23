import BotaoZap from "@/components/BotaoZap";
import fotoBerk from "@/assets/img/retrato.webp";

const DUVIDAS = [
  ["E se for online e não funcionar para mim?", "O treino é montado para você, e o suporte no WhatsApp está nos dois planos. No Premium, você também grava o exercício e eu corrijo a execução. O resultado varia de pessoa para pessoa e depende da sua constância."],
  ["Tenho pouco tempo para treinar", "Me diga quantos dias e quanto tempo você tem. O treino parte disso."],
  ["Estou parado. Posso começar?", "Pode me chamar. A gente começa de onde você está. Se você tem dor, lesão ou alguma condição de saúde, converse antes com o seu médico."],
  ["Não quero ficar grande demais", "O treino segue o objetivo que você escolher. Dá para buscar definição e proporção."],
];

export default function Duvidas() {
  return (
    <section className="perguntas claro">
      <div className="centro">
        <div className="duvidas-corpo">
          {/* Cartão do Berk: título, foto e atalho para quem tem outra pergunta */}
          <div className="pergunte surge">
            <img src={fotoBerk.src} width={fotoBerk.width} height={fotoBerk.height} alt="Berk sorrindo, de braços cruzados" loading="lazy" />
            <div className="pergunte-texto">
              <h2><span className="h-a">Antes de</span> <span className="h-b brasa">me chamar</span></h2>
              <p>Ficou outra dúvida? Me pergunta direto.</p>
              <BotaoZap plano="geral">Falar no WhatsApp</BotaoZap>
            </div>
          </div>
          <div className="duvidas">
            {DUVIDAS.map(([pergunta, resposta], i) => (
              <details className="surge" name="duvidas" key={pergunta} open={i === 0}>
                <summary><b aria-hidden="true">{`0${i + 1}`}</b>{pergunta}<i /></summary>
                <p>{resposta}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
