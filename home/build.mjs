// Monta home/dist: a tela de escolha na raiz, a versão 1 em /v1 e a versão 2 em /v2.
// Uso: node build.mjs            (raiz do domínio)
//      BASE_PATH=/coxa node build.mjs   (dentro de uma subpasta)
import { execSync } from "node:child_process";
import { cpSync, rmSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const aqui = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(aqui, "dist");
const base = process.env.BASE_PATH || "";

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist);

for (const [rota, pasta] of [["v1", "../pagina"], ["v2", "../pagina-v2"]]) {
  const projeto = path.join(aqui, pasta);
  execSync("npm run build", { cwd: projeto, stdio: "inherit", env: { ...process.env, BASE_PATH: `${base}/${rota}` } });
  cpSync(path.join(projeto, "out"), path.join(dist, rota), { recursive: true });
}

cpSync(path.join(aqui, "index.html"), path.join(dist, "index.html"));
for (const foto of ["capa.webp", "recorte.webp"]) {
  cpSync(path.join(aqui, "../pagina-v2/assets/img", foto), path.join(dist, foto));
}
