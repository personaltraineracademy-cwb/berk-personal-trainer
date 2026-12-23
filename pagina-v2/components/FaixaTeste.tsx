import { CONFIG } from "@/lib/config";

export default function FaixaTeste() {
  if (!CONFIG.modoTeste) return null;
  return <div className="teste">Modo de teste.{CONFIG.pixelId ? "" : " Falta o Pixel da Meta."}</div>;
}
