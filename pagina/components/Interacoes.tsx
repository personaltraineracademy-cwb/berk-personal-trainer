"use client";

import { useEffect } from "react";

/* Animação de entrada, botão fixo do celular e evento Lead. */
export default function Interacoes() {
  useEffect(() => {
    let enviado = false;
    const aoClicar = (e: MouseEvent) => {
      if (enviado || !(e.target as Element).closest("[data-zap]")) return;
      enviado = true;
      window.fbq?.("track", "Lead", { content_name: "pagina" });
    };
    document.addEventListener("click", aoClicar);

    if (!("IntersectionObserver" in window)) {
      document.documentElement.classList.remove("js");
      return () => document.removeEventListener("click", aoClicar);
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

    // Botão fixo: só aparece quando nenhum outro botão está na tela
    const visiveis = new Set<Element>();
    const botoes = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => (e.isIntersecting ? visiveis.add(e.target) : visiveis.delete(e.target)));
      document.getElementById("fixo")?.classList.toggle("mostra", !visiveis.size);
    });
    document.querySelectorAll("main .botao").forEach((el) => botoes.observe(el));

    return () => {
      document.removeEventListener("click", aoClicar);
      surgir.disconnect();
      botoes.disconnect();
    };
  }, []);

  return null;
}
