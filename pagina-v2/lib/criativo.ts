import { FIM_DA_MENSAGEM } from "./whatsapp";

/*
 * Título da abertura em três linhas: entrada, destaque (grande, laranja) e fecho.
 * Cada criativo (utm_content, 01 a 30) pode trocar o título.
 */
type Linhas = [entrada: string, destaque: string, fecho: string];

const PADRAO: Linhas = ["Treino de coxa", "com método,", "feito para o seu corpo."];

const TITULOS: { linhas: Linhas; criativos: number[] }[] = [
  { linhas: ["A coxa está", "participando", "do seu treino?"], criativos: [1, 6, 7, 8, 9, 10, 11] },
  { linhas: ["Treino de coxa", "para aparecer", "na bermuda."], criativos: [2, 12, 13, 14, 15, 16] },
  { linhas: ["Você treina. O que falta", "para a coxa", "evoluir?"], criativos: [3, 5, 17, 18, 19, 20, 21] },
  { linhas: ["Seu treino de coxa,", "comigo", "a distância."], criativos: [4, 22, 23, 24, 25, 26] },
  { linhas: ["Treino de coxa a partir de", "R$\u00a0147", "por mês."], criativos: [27, 28, 29, 30] },
];

/* --n é o número de letras do destaque: o CSS usa para a linha ocupar a largura sem estourar. */
function montar([entrada, destaque, fecho]: Linhas) {
  return `<span class="t-a">${entrada}</span> <span class="t-b" style="--n:${Math.max(destaque.length, 8)}">${destaque}</span> <span class="t-c">${fecho}</span>`;
}

export const tituloPadrao = montar(PADRAO);

/*
 * Script em texto puro, executado antes da hidratação. Também marca o <html> com "js",
 * ajusta a abertura, a ordem dos planos (criativo 26) e a "ref." das mensagens de WhatsApp.
 */
export const scriptCriativo = `(function(){
  var c = new URLSearchParams(location.search).get("utm_content") || "";
  var n = /^\\d{1,2}$/.test(c) ? +c : 0;
  if (!n) return;
  var titulo = ${JSON.stringify(TITULOS.map((t) => ({ html: montar(t.linhas), criativos: t.criativos })))}.filter(function (t) { return t.criativos.indexOf(n) > -1; })[0];
  if (titulo) document.getElementById("titulo").innerHTML = titulo.html;
  if (n >= 27 && n <= 30) document.getElementById("desde").hidden = true;
  if (n === 26) document.getElementById("listaPlanos").classList.add("troca");
  var fim = encodeURIComponent(${JSON.stringify(FIM_DA_MENSAGEM)});
  var ref = encodeURIComponent(" (ref. " + ("0" + n).slice(-2) + ")");
  document.querySelectorAll("[data-zap]").forEach(function (a) {
    a.href = a.href.replace(fim, ref + fim);
  });
})();`;
