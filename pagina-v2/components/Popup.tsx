"use client";

import { useEffect, useRef, useState } from "react";
import { CONFIG } from "@/lib/config";

/*
 * Popup de captura no padrão da skill lp-pos-pta: nome, e-mail e telefone (+55),
 * UTMs e URL ocultas. Todo link com data-zap abre o popup e, depois do envio,
 * segue para o link daquele botão. Sem JavaScript, o link funciona direto.
 */
const UTMS = ["utm_source", "utm_term", "utm_campaign", "utm_medium", "utm_content"];

function lerUtms(): Record<string, string> {
  const q = new URLSearchParams(location.search);
  const daUrl = Object.fromEntries(UTMS.map((k) => [k, q.get(k) || ""]));
  try {
    if (UTMS.some((k) => daUrl[k])) {
      UTMS.forEach((k) => sessionStorage.setItem(k, daUrl[k]));
      return daUrl;
    }
    return Object.fromEntries(UTMS.map((k) => [k, sessionStorage.getItem(k) || ""]));
  } catch {
    return daUrl;
  }
}

/* Só dígitos; remove o 55 quando a pessoa cola o número com o código do país. */
function digitosDoTelefone(valor: string) {
  const d = valor.replace(/\D/g, "");
  return d.length > 11 && d.startsWith("55") ? d.slice(2) : d;
}

export default function Popup() {
  const caixa = useRef<HTMLDialogElement>(null);
  const destino = useRef("");
  const leadEnviado = useRef(false);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState("");

  useEffect(() => {
    lerUtms(); // guarda as UTMs já na chegada
    const aoClicar = (e: MouseEvent) => {
      const link = (e.target as Element).closest<HTMLAnchorElement>("a[data-zap]");
      if (!link || !caixa.current?.showModal) return;
      e.preventDefault();
      destino.current = link.href;
      setErro("");
      caixa.current.showModal();
    };
    // Voltando do WhatsApp pelo botão "voltar", o formulário não pode ficar travado.
    const aoVoltar = () => setEnviando(false);
    document.addEventListener("click", aoClicar);
    addEventListener("pageshow", aoVoltar);
    return () => {
      document.removeEventListener("click", aoClicar);
      removeEventListener("pageshow", aoVoltar);
    };
  }, []);

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const campos = new FormData(e.currentTarget);
    const digitos = digitosDoTelefone(String(campos.get("telefone")));
    if (digitos.length < 10 || digitos.length > 11) {
      setErro("Informe o DDD e o número (apenas números).");
      document.getElementById("phone")?.focus();
      return;
    }
    setErro("");
    setEnviando(true);

    const utms = lerUtms();
    const payload = {
      nome: String(campos.get("nome")).trim(),
      email: String(campos.get("email")).trim().toLowerCase(),
      telefone: `+55${digitos}`,
      utm_source: utms.utm_source,
      utm_term: utms.utm_term,
      utm_campaign: utms.utm_campaign,
      utm_medium: utms.utm_medium,
      utm_content: utms.utm_content,
      url: location.href,
    };

    if (CONFIG.webhook && CONFIG.produto) {
      try {
        const resposta = await fetch(`${CONFIG.webhook}?produto=${encodeURIComponent(CONFIG.produto)}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
          signal: AbortSignal.timeout(15000),
        });
        if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
      } catch {
        setEnviando(false);
        setErro("Não foi possível enviar. Verifique sua conexão e tente novamente.");
        return;
      }
    }

    if (!leadEnviado.current) {
      leadEnviado.current = true;
      window.fbq?.("track", "Lead", { content_name: "pagina" });
    }
    location.assign(destino.current);
  }

  return (
    <dialog
      id="popup-inscricao"
      className="popup"
      ref={caixa}
      aria-labelledby="popup-title"
      onClick={(e) => e.target === e.currentTarget && caixa.current?.close()}
    >
      <div className="popup-corpo">
        <button type="button" id="popup-fechar" aria-label="Fechar" onClick={() => caixa.current?.close()}>×</button>
        <h2 id="popup-title"><span className="h-a">Falta</span> <span className="h-b brasa">pouco.</span></h2>
        <p>Preencha seus dados para continuar no WhatsApp.</p>
        <form id="form_coxa" onSubmit={enviar}>
          <label htmlFor="name">Nome</label>
          <input type="text" id="name" name="nome" required autoComplete="name" placeholder="Seu nome completo" />
          <label htmlFor="email">E-mail</label>
          <input type="email" id="email" name="email" required autoComplete="email" placeholder="seu@email.com" />
          <label htmlFor="phone">Telefone</label>
          <div className="fone">
            <span>+55</span>
            <input type="tel" id="phone" name="telefone" required inputMode="numeric" maxLength={15} autoComplete="tel-national" placeholder="11 99999-9999"
              onInput={(e) => { e.currentTarget.value = e.currentTarget.value.replace(/\D/g, ""); setErro(""); }} />
          </div>
          <small>DDD + número (apenas números)</small>
          <p id="erro-telefone" role="alert">{erro}</p>
          <button type="submit" id="btn-enviar-form" className="botao" disabled={enviando}>{enviando ? "Enviando..." : "Continuar"}</button>
        </form>
      </div>
    </dialog>
  );
}
