# MinhaDoc

Guia dos Projetos Interdisciplinares de ADS da UNIFASIPE. A versão **0.7.0** inclui a página de Configuração, acessível pela engrenagem no menu principal.

## Configuração

- Cadastre uma chave própria do Gemini para esta sessão ou deixe o campo vazio para usar a chave institucional. A chave própria usa a cota do aluno e dispensa a espera de cinco minutos.
- Use **Testar conexão com o Gemini** para fazer uma consulta curta com a chave própria. O teste envia uma mensagem fixa e pode consumir cota do projeto no Google.
- Em **Dados locais**, importe, exporte ou limpe o projeto e as avaliações deste navegador. Para incluir a chave própria no JSON, marque a opção de backup criptografado e crie uma senha exclusiva. Na importação, use essa senha ou importe só o projeto. Backups anteriores continuam aceitos. Guarde a senha para recuperar a chave.
- A chave digitada fica em memória até sair da página ou recarregar o site. A limpeza local preserva o controle de espera da chave institucional.

Para publicar, implante o Worker atualizado antes de rodar o workflow do GitHub Pages. O novo limite da chave própria é provisionado pelo Wrangler. As variáveis e os segredos atuais continuam válidos.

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

