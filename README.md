# MinhaDoc

Guia dos Projetos Interdisciplinares de ADS da UNIFASIPE. A versão **0.5.0** reorganiza a Documentação com um painel de apoio ao lado do editor em telas largas e acima do conteúdo em telas estreitas.

O painel mostra a orientação principal, o vídeo de apoio e o botão para abrir os detalhes.

## Trocar os vídeos da Documentação

Em `fonte/secoes/videos-documentacao.js`, `VIDEO_DEMONSTRACAO` define o vídeo provisório exibido quando falta uma gravação. Defina o valor como `null` para encerrar a demonstração.

Para trocar uma gravação, substitua `null` em `video: { identificadorYoutube: null }` pelo ID do YouTube entre aspas. Use apenas o valor de `v=` ou o trecho após `youtu.be/` no link.

| Tema | Arquivo em `fonte/secoes/` |
| --- | --- |
| Orientações gerais | `orientacoes-gerais.js` |
| Resumo e Palavras-chave | `resumo.js` |
| Introdução, Justificativa e Objetivos | `introducao.js` |
| Revisão de literatura, Tópicos envolvidos e Comparativo | `revisao-literatura.js` |
| Materiais e métodos e seus subtópicos | `materiais-metodos.js` |
| Resultados e discussões | `resultados-discussao.js` |
| Perspectivas futuras | `perspectivas-futuras.js` |
| Considerações finais | `consideracoes-finais.js` |
| Referências bibliográficas | `referencias-bibliograficas.js` |

Durante a demonstração, subtópicos exibem o vídeo configurado no tópico principal quando disponível. Com a demonstração desativada, os subtópicos voltam a apontar para o tópico principal. Para dar um vídeo próprio a um subtópico, adicione a propriedade `video` ao arquivo dele. Na Identificação, que usa o vídeo apenas na demonstração, uma gravação própria pode ser configurada na entrada `identificacao` de `fonte/secoes/indice.js`.

## Executar localmente

Com Node.js 24 e npm, execute `npm install` e `npm run dev`. Para verificar e compilar o projeto, execute `npm run lint`, `npm test` e `npm run build`. O site estático é gerado em `dist/`.

O projeto é salvo por origem do navegador. A estrutura JSON 2 inclui as avaliações e aceita backups da estrutura 1, usados na versão 0.2. Os controles de edição e backup funcionam sem a API.

Para ativar a avaliação, siga o [guia do GitHub Pages, Turnstile e Cloudflare Worker](./api/README.md). Consulte também o [contexto do projeto](./CONTEXTO.md) e o [histórico de versões](./HISTÓRICO.MD).

As páginas de leitura incluem pesquisa científica, uso responsável de IA, ferramentas e FAQ. O material para tutor externo está em `public/materiais/instrucoes-academicas.md`. A logo do curso foi fornecida pelo responsável, e a imagem de estante foi gerada com ImageGen para uso como fundo decorativo. O modelo institucional revisado ainda precisa ser disponibilizado.

