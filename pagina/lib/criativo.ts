import { FIM_DA_MENSAGEM } from "./whatsapp";

/* Título da abertura conforme o número do criativo em utm_content (01 a 30). */
const TITULOS: { texto: string; criativos: number[] }[] = [
  { texto: "A coxa está participando do seu treino?", criativos: [1, 6, 7, 8, 9, 10, 11] },
  { texto: "Treino de coxa para aparecer na bermuda.", criativos: [2, 12, 13, 14, 15, 16] },
  { texto: "Você treina. O que falta para a coxa evoluir?", criativos: [3, 5, 17, 18, 19, 20, 21] },
  { texto: "Seu treino de coxa, comigo a distância.", criativos: [4, 22, 23, 24, 25, 26] },
  { texto: "Treino de coxa a partir de R$\u00a0147 por mês.", criativos: [27, 28, 29, 30] },
];

/*
 * Script em texto puro, executado antes da hidratação. Também marca o <html> com "js",
 * ajusta a abertura, a ordem dos planos (criativo 26) e a "ref." das mensagens de WhatsApp.
 */
export const scriptCriativo = `(function(){
  var c = new URLSearchParams(location.search).get("utm_content") || "";
  var n = /^\\d{1,2}$/.test(c) ? +c : 0;
  if (!n) return;
  var titulo = ${JSON.stringify(TITULOS)}.filter(function (t) { return t.criativos.indexOf(n) > -1; })[0];
  if (titulo) document.getElementById("titulo").textContent = titulo.texto;
  if (n >= 27 && n <= 30) document.getElementById("desde").hidden = true;
  if (n === 26) document.getElementById("listaPlanos").classList.add("troca");
  var fim = encodeURIComponent(${JSON.stringify(FIM_DA_MENSAGEM)});
  var ref = encodeURIComponent(" (ref. " + ("0" + n).slice(-2) + ")");
  document.querySelectorAll("[data-zap]").forEach(function (a) {
    a.href = a.href.replace(fim, ref + fim);
  });
})();`;
