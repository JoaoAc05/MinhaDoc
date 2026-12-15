# API do MinhaDoc 0.7

O POST para `/validar` aceita `chaveGemini` opcional nas avaliações. Quando ausente, a requisição usa `CHAVE_API_GEMINI`. A operação `testar-conexao` exige a chave própria e o token Turnstile. Ela envia uma mensagem fixa ao Gemini e comprova que o modelo aceitou a solicitação. Ela pode consumir cota e não envia dados do projeto.

A chave própria viaja no corpo HTTPS até o Worker e segue apenas no cabeçalho de autenticação do Gemini. Falhas com a chave própria são devolvidas ao aluno, sem nova consulta com a chave institucional.

## Verificação local

Na raiz do projeto, execute:

```sh
npm install
npm run lint
npm test
npm run build
npx wrangler deploy --config api/wrangler.toml --dry-run --outdir dist-api
```

O último comando só empacota o Worker. Os testes automatizados usam respostas simuladas de Siteverify e Gemini, sem rede, domínio ou chaves. As [chaves oficiais de teste do Turnstile](https://developers.cloudflare.com/turnstile/troubleshooting/testing/) funcionam sem domínio real, mas o sucesso simulado não traz a ação e retorna um hostname fixo. Por isso a validação de produção permanece estrita e o teste de ponta a ponta com widget real é feito no endereço autorizado.

## 1. Descobrir o endereço do site

1. Se ainda não houver um repositório remoto, crie um no GitHub e envie o código. Confirme que a visibilidade do repositório é apropriada antes de publicar.
2. Em **Settings → Pages → Build and deployment**, selecione **GitHub Actions** como fonte. Deixe as duas variáveis públicas da IA ausentes na primeira publicação.
3. Em **Actions → Publicar MinhaDoc no GitHub Pages → Run workflow**, rode o fluxo manual. Copie o endereço exibido em **Settings → Pages**. Veja [configuração da fonte de publicação](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
4. Se o endereço for, por exemplo, `https://usuario.github.io/MinhaDoc/`, o hostname do widget é `usuario.github.io` e a origem para CORS é `https://usuario.github.io`. A API terá seu próprio endereço. O caminho `/MinhaDoc/` não entra em nenhuma das duas configurações. Outros projetos sob esse mesmo hostname compartilham a origem do navegador. Use um hostname dedicado se precisar isolar origens.

Se a página publicada estiver em branco e o HTML apontar para `/fonte/principal.js`, o GitHub Pages está servindo o código-fonte. O fluxo manual gera e publica `dist/`, cujo HTML aponta para `./assets/`. O botão **Run workflow** aparece na página do fluxo para quem entrou no GitHub com acesso de escrita ao repositório.

## 2. Criar o widget e o Worker

1. No painel da Cloudflare, abra **Turnstile → Add widget**. Dê um nome ao widget, adicione o hostname do site e selecione **Managed**. Copie a **site key** e mantenha a **secret key** em local seguro. Consulte [como criar um widget](https://developers.cloudflare.com/turnstile/get-started/widget-management/).
2. Com a implantação autorizada, execute os comandos abaixo na raiz do projeto. O login abre o navegador para você autorizar sua conta. Se for seu primeiro Worker, habilite o subdomínio `workers.dev` no painel quando solicitado. Use o plano gratuito e mantenha `ORIGENS_PERMITIDAS` vazia durante a criação inicial.
3. Cadastre os valores nos prompts dos comandos `secret put`. O nome da variável é público, o valor é segredo.

```sh
npx wrangler login
npx wrangler deploy --config api/wrangler.toml
npx wrangler secret put CHAVE_API_GEMINI --config api/wrangler.toml
npx wrangler secret put CHAVE_SECRETA_TURNSTILE --config api/wrangler.toml
```

Use a chave já criada no Google AI Studio para `CHAVE_API_GEMINI` e a **secret key** do widget para `CHAVE_SECRETA_TURNSTILE`. Se preferir, cadastre os dois como **Secret** em **Workers & Pages → minhadoc-api → Settings → Variables and Secrets**. Evite colocar os valores no chat, repositório, JSON, variáveis `VITE_` ou argumentos de terminal. Consulte [Wrangler](https://developers.cloudflare.com/workers/get-started/guide/) e [segredos de Workers](https://developers.cloudflare.com/workers/configuration/secrets/).

## 3. Ativar e testar

1. Preencha `ORIGENS_PERMITIDAS` no `api/wrangler.toml` com a origem do site confirmada. Execute novamente `npx wrangler deploy --config api/wrangler.toml`.
2. No repositório do GitHub, em **Settings → Secrets and variables → Actions → Variables → Repository variables**, crie as duas **variáveis públicas**. O job de build lê essas variáveis antes de iniciar o job associado ao ambiente `github-pages`:
   - `VITE_API_VALIDACAO_URL` recebe o endereço HTTPS mostrado em **Workers & Pages → minhadoc-api → Settings → Domains & Routes**, acrescido de `/validar`. Exemplo ilustrativo: `https://minhadoc-api.seu-subdominio.workers.dev/validar`. Cole somente o endereço real, incluindo `https://`, sem aspas ou barra após `validar`.
   - `VITE_TURNSTILE_SITE_KEY` recebe a **site key** do widget.
3. Execute novamente o fluxo manual **Publicar MinhaDoc no GitHub Pages**.
4. Abra o site, preencha um tópico com conteúdo fictício, clique em **Validar** e confirme o envio depois do Turnstile. Confira a pontuação, a revisão da escrita, o intervalo de cinco minutos, a restauração do feedback ao recarregar e a indicação de avaliação desatualizada ao editar.
5. No Google AI Studio, confirme cota e acesso ao modelo `gemini-3.1-flash-lite` no projeto da chave. Registre a latência e revise o feedback com exemplos fictícios de texto, lista e tabela antes de liberar para a turma. O [plano gratuito do Gemini](https://ai.google.dev/gemini-api/docs/pricing) pode usar o conteúdo para melhoria de produtos. Confira os [termos vigentes](https://ai.google.dev/gemini-api/terms) e a autorização institucional antes de disponibilizar a IA.

Para suspender os envios imediatamente, esvazie `ORIGENS_PERMITIDAS` e publique o Worker novamente. Remova as duas variáveis públicas e refaça o build do site para desabilitar o botão.

## Diagnosticar falhas de avaliação

Na aba **Rede** das ferramentas do navegador, abra a resposta da requisição POST para `/validar` e confira apenas o status HTTP e o campo `codigo`.

| Código | O que verificar |
| --- | --- |
| `nao-configurado` | Confira se o Worker publicado tem os dois segredos, o modelo e os bindings de limite definidos no `wrangler.toml`. |
| `verificacao-nao-configurada` | Cadastre novamente `CHAVE_SECRETA_TURNSTILE` com a **secret key** do mesmo widget da site key usada no GitHub. |
| `verificacao-indisponivel` | Repita o teste. Se persistir, confira o status do Turnstile e os eventos do Worker. |
| `token-invalido` | Refazer o desafio. Se persistir, confira se o widget autoriza `joaoac05.github.io` e se a site key corresponde ao widget. |
| `provedor-indisponivel` | Verifique a chave, o acesso ao modelo e a disponibilidade no Google AI Studio. |

Após corrigir a configuração, valide um texto fictício no site publicado e confira se o feedback aparece. Compartilhe somente o status e o código da resposta ao reportar uma falha.

Se o Worker atualizado continuar retornando `verificacao-indisponivel`, abra os logs em tempo real com `npx wrangler tail --config api/wrangler.toml` e repita uma validação fictícia. Procure a linha `Siteverify:`. Ela identifica falha na requisição, timeout, status HTTP inesperado, falha na leitura ou erro interno do provedor. Compartilhe somente essa linha. O diagnóstico registra valores fixos e o status HTTP, sem registrar token, chave ou texto.

## Limites desta entrega

- Há limites aproximados por localidade Cloudflare de 30 verificações por minuto, 6 consultas institucionais e 20 consultas com chave própria por minuto. O teste de conexão usa o limite da chave própria. O intervalo de cinco minutos vale para a chave institucional e independe de importação ou limpeza do projeto. Onde disponível, o navegador usa Web Locks para evitar avaliações simultâneas entre abas.
- Os limites regionais e a cota do projeto no Gemini são as proteções desta entrega. Um teto estrito mundial e um controle estrito de concorrência no servidor dependem de estado coordenado, como Durable Objects, e ficam para decisão explícita. CORS e Turnstile auxiliam na mitigação de abuso em uma API pública. [Rate Limiting e limites estritos](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/)
- O Worker nunca envia token Turnstile ou identificação dos integrantes e do mentor ao Gemini. Pode haver dados pessoais no conteúdo escrito pelo próprio aluno. A interface pede sua remoção antes do envio.
- As rubricas e os pesos são iniciais, versionados no código e sujeitos à revisão pedagógica. Ao mudar uma rubrica, incremente `VERSAO_CRITERIOS` em `compartilhado/contrato.js`. Os backups são editáveis pelo usuário e não constituem comprovação de uma avaliação.
- A persistência usa a estrutura 3. Backups das estruturas 1 e 2 continuam aceitos. Linhas antigas do comparativo são convertidas em texto, com os rótulos de tecnologia, critério e evidência. O intervalo de validação fica fora do backup.
- A configuração inicial mantém a IA indisponível até a definição do site e dos dois segredos. Testes simulados e empacotamento não substituem a prova real de Turnstile, Gemini e cotas.
