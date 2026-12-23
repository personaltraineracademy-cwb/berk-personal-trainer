"use client";

import { useEffect } from "react";

/* Animação de entrada, botão fixo do celular. */
export default function Interacoes() {
  useEffect(() => {
    // Abertura viva na rolagem (--s). Só transform, um rAF por vez.
    const capa = document.querySelector<HTMLElement>(".abertura");
    const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let quadro = 0;
    const pintar = () => {
      quadro = 0;
      if (!capa) return;
      const s = Math.min(1, Math.max(0, scrollY / capa.offsetHeight));
      capa.classList.toggle("fora", s >= 1); // fora da tela: pausa as animações
      capa.style.setProperty("--s", s.toFixed(3));
    };
    const agendar = () => { quadro ||= requestAnimationFrame(pintar); };
    if (!parado) {
      addEventListener("scroll", agendar, { passive: true });
      agendar();
    }
    const limparCapa = () => {
      removeEventListener("scroll", agendar);
      cancelAnimationFrame(quadro);
      quadro = 0;
    };

    if (!("IntersectionObserver" in window)) {
      document.documentElement.classList.remove("js");
      return limparCapa;
    }

    const surgir = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("visto");
          surgir.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll(".surge").forEach((el) => surgir.observe(el));
    // Só esconde o que vai surgir depois que há quem revele: sem script, tudo aparece.
    document.documentElement.classList.add("pronto");

    // Botão fixo: só aparece quando nenhum outro botão está na tela
    const visiveis = new Set<Element>();
    const botoes = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => (e.isIntersecting ? visiveis.add(e.target) : visiveis.delete(e.target)));
      document.getElementById("fixo")?.classList.toggle("mostra", !visiveis.size);
    });
    document.querySelectorAll("main .botao").forEach((el) => botoes.observe(el));

    return () => {
      limparCapa();
      surgir.disconnect();
      botoes.disconnect();
    };
  }, []);

  return null;
}
