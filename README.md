# MinhaDoc

Guia dos Projetos Interdisciplinares de ADS da UNIFASIPE. A versão **0.3.0** inclui salvamento no navegador, backups JSON e avaliação pedagógica por IA quando configurada.

## Executar localmente

Com Node.js 24 e npm, execute `npm install` e `npm run dev`. Para verificar e compilar o projeto, execute `npm run lint`, `npm test` e `npm run build`. O site estático é gerado em `dist/`.

O projeto é salvo por origem do navegador. A estrutura JSON 2 inclui as avaliações e aceita backups da estrutura 1, usados na versão 0.2. Os controles de edição e backup funcionam sem a API.

Para ativar a avaliação, siga o [guia do GitHub Pages, Turnstile e Cloudflare Worker](./api/README.md). Consulte também o [contexto do projeto](./CONTEXTO.md) e o [histórico de versões](./HISTÓRICO.MD).

