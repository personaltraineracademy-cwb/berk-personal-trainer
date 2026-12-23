import Abertura from "@/components/Abertura";
import Reconhecer from "@/components/Reconhecer";
import Metodo from "@/components/Metodo";
import Online from "@/components/Online";
import Sobre from "@/components/Sobre";
import Planos from "@/components/Planos";
import Duvidas from "@/components/Duvidas";
import Fecho from "@/components/Fecho";
import Rodape from "@/components/Rodape";
import Popup from "@/components/Popup";
import BotaoZap from "@/components/BotaoZap";
import Interacoes from "@/components/Interacoes";
import Pixel from "@/components/Pixel";
import FaixaTeste from "@/components/FaixaTeste";
import { scriptCriativo } from "@/lib/criativo";

export default function Pagina() {
  return (
    <>
      <FaixaTeste />
      <main>
        <Abertura />
        <Reconhecer />
        <Metodo />
        <Online />
        <Sobre />
        <Planos />
        <Duvidas />
        <Fecho />
      </main>
      <Rodape />
      <Popup />

      <div className="fixo" id="fixo">
        <BotaoZap plano="geral">Falar no WhatsApp</BotaoZap>
      </div>

      {/* Roda durante a leitura do HTML: aplica o utm_content antes da primeira pintura. */}
      <script dangerouslySetInnerHTML={{ __html: scriptCriativo }} />
      <Interacoes />
      <Pixel />
    </>
  );
}
