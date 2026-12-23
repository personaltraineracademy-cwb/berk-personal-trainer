# Página Coxa Pro 30+ (Next.js)

    npm install
    npm run dev                      # http://localhost:3000
    npm run build                    # gera a pasta out/
    BASE_PATH=/coxa npm run build    # para publicar em seudominio.com.br/coxa/

Envie o conteúdo de `out/` para a hospedagem. Não precisa de Node no servidor.

Antes de publicar, edite `lib/config.ts` (pixelId, modoTeste, whatsapp) e gere o build de novo.
