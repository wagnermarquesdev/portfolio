# Portfólio · Wagner Marques

Site: https://portfolio.crimsongenesis.com.br/

Portfólio de jogos, sistemas web e ferramentas de desenvolvimento. Feito em React, sem servidor: é um site estático publicado no Cloudflare Workers, configurado em `wrangler.jsonc`.

## Como editar

- **Conteúdo** (textos, projetos, imagens e contatos): edite `dados.js` e recarregue a página. Não é preciso compilar nada.
- **Imagens**: salve em `img/`, de preferência em WebP com até 1600 px de largura, e use o nome do arquivo em `dados.js`.
- **Visual**: edite `style.css`. O fundo animado fica em `fundo.js`.
- **Estrutura dos componentes**: edite `src/App.jsx` e gere o `app.js` de novo: 

```bash
npm ci
npm run build
```

Cada envio (push) para a branch `main` publica o site automaticamente. Arquivos listados em `.assetsignore` ficam no repositório, mas não vão para o site.

## Créditos

Fonte Plus Jakarta Sans (`fonts/LICENSE`), ícones de interface Lucide e ícones de marcas Simple Icons (`licencas/`). As marcas pertencem aos respectivos titulares.

© Wagner Marques · Crimson Genesis Studio. Todos os direitos reservados.
