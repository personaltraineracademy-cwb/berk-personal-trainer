import fotoCidade from "@/assets/img/cidade.webp";

export default function Online() {
  return (
    <section className="online">
      <div className="texto">
        <h2 className="surge">Online, sim. Sozinho, não.</h2>
        <ol>
          <li><h3>A gente conversa</h3><p>Você me conta onde treina, quanto tempo tem e o que trava. Se fizer sentido, escolhe o plano.</p></li>
          <li><h3>Eu monto o seu treino</h3><p>Depois da chamada inicial, você recebe um treino com foco em coxa, para a sua rotina.</p></li>
          <li><h3>Você treina e me chama</h3><p>Travou em um exercício? Fala comigo no WhatsApp. Quem responde é quem montou o treino.</p></li>
        </ol>
      </div>
      <img src={fotoCidade.src} width={fotoCidade.width} height={fotoCidade.height} alt="Berk sorrindo, em uma avenida da cidade" loading="lazy" />
    </section>
  );
}
