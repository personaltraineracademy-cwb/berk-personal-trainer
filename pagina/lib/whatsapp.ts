import { CONFIG } from "./config";

export const FIM_DA_MENSAGEM = "\nO que mais trava o meu treino é: ";

export function linkWhatsApp(plano: string) {
  const assunto = plano === "geral" ? "treino." : `plano ${plano}.`;
  const texto = `Oi, Berk! Vi a página do Coxa Pro 30+ e quero saber mais sobre o ${assunto}${FIM_DA_MENSAGEM}`;
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`;
}
