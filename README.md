# berk-personal-trainer

Páginas de venda **Coxa Pro 30+** (Berk Personal Trainer), em Next.js com exportação estática.

| Pasta | O que é |
| --- | --- |
| `home/` | Tela inicial com um card para cada versão |
| `pagina/` | Versão 1, feita pelo gestor de tráfego (detalhes em `pagina/LEIA-ME.md`) |
| `pagina-v2/` | Versão 2, nova (detalhes e pendências em `pagina-v2/README.md`) |

## Gerar o site completo

    (cd pagina && npm ci)
    (cd pagina-v2 && npm ci)
    node home/build.mjs                  # gera home/dist/
    BASE_PATH=/coxa node home/build.mjs  # para publicar em uma subpasta

Envie o conteúdo de `home/dist/` para a hospedagem: a escolha fica na raiz, a versão 1 em `/v1/` e a versão 2 em `/v2/`.

## Trabalhar em uma versão

    cd pagina-v2
    npm run dev      # http://localhost:3000

---

Desenvolvido por [WeNorth Club](https://wenorthclub.com.br/).
