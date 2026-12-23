# berk-personal-trainer

Página de vendas **Coxa Pro 30+** (Berk Personal Trainer), em Next.js com exportação estática.

## Rodar e publicar

    npm install
    npm run dev                      # http://localhost:3000
    npm run build                    # gera a pasta out/
    BASE_PATH=/coxa npm run build    # para publicar em uma subpasta

Envie o conteúdo de `out/` para a hospedagem. Não precisa de Node no servidor.

## Pendências antes de rodar anúncios

Tudo em `lib/config.ts`, e é preciso gerar o build de novo depois de alterar.

- `produto`: nomenclatura usada em `?produto=` no webhook. **Enquanto estiver vazia, os leads do popup não são salvos**; a pessoa só é redirecionada ao WhatsApp.
- `pixelId`: ID do Pixel da Meta.
- Política de privacidade: o popup coleta nome, e-mail e telefone, e a página ainda não tem esse link.

## Links dos anúncios

`?utm_content=01` a `30` troca o título da abertura e entra na mensagem do WhatsApp como "(ref. 01)".

---

Desenvolvido por [WeNorth Club](https://wenorthclub.com.br/).
