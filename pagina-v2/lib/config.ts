/* ============ CONFIGURAÇÃO: preencha aqui antes de publicar ============
   Depois de alterar, rode `npm run build` de novo. */
export const CONFIG = {
  // Deixe true enquanto testa. Troque para false ao publicar.
  modoTeste: false,
  // Número do Pixel da Meta (o mesmo do quiz). Vazio = não carrega o Pixel.
  pixelId: "",
  // Para onde o popup envia os leads (ex.: webhook do Make). Vazio = o lead NÃO é salvo.
  // Webhook de "outros produtos" do Make (padrão da skill lp-pos-pta).
  webhook: "https://hook.us1.make.com/bj1q14346ezeybpcqjb9ctea89aoatvn",
  // Nomenclatura do produto (vai em ?produto=). Vazio = nada é enviado.
  produto: "",
  // WhatsApp do Berk: 55 + DDD + número, só dígitos.
  whatsapp: "5547988043993",
};
