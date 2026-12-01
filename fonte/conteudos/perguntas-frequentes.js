export const categoriasFaq = [
    {
        titulo: "Uso do MinhaDoc",
        perguntas: [
            {
                id: "mentor",
                titulo: "O MinhaDoc substitui o acompanhamento do mentor?",
                resposta: [
                    { tipo: 'paragrafo', texto: "Não. O MinhaDoc é uma ferramenta complementar que disponibiliza orientações, exemplos e avaliações para auxiliar na elaboração da documentação. O acompanhamento do mentor continua sendo fundamental para esclarecer dúvidas, orientar o desenvolvimento do projeto e avaliar os conteúdos produzidos." },
                ],
            },
            {
                id: "secoes",
                titulo: "Preciso preencher todas as seções da documentação?",
                resposta: [
                    { tipo: 'paragrafo', texto: "Não necessariamente. O preenchimento das seções depende da etapa de desenvolvimento e das características do seu projeto. Consulte seu mentor para identificar quais conteúdos deverão ser elaborados. Você também pode preencher as seções na ordem que considerar mais adequada." },
                ],
            },
            {
                id: "salvamento",
                titulo: "Preciso salvar manualmente minha documentação?",
                resposta: [
                    { tipo: 'paragrafo', texto: "Não. Os conteúdos são salvos automaticamente no navegador, permitindo que você feche a plataforma e continue posteriormente, utilizando o mesmo dispositivo e perfil do navegador. Entretanto, a exclusão dos dados de navegação poderá ocasionar a perda dessas informações." },
                ],
            },
            {
                id: "backup",
                titulo: "Como posso realizar um backup ou continuar minha documentação em outro computador?",
                resposta: [
                    { tipo: 'paragrafo', texto: "Utilize a funcionalidade de exportação para gerar um arquivo JSON contendo os dados do seu projeto. Esse arquivo poderá ser utilizado para recuperar sua documentação, continuar em outro computador ou compartilhar os conteúdos com os demais integrantes do grupo." },
                    { tipo: 'paragrafo', texto: "Recomendamos realizar backups regularmente, pois o MinhaDoc não mantém uma cópia centralizada da sua documentação." },
                ],
            },
            {
                id: "validacao",
                titulo: "Como funciona a validação dos conteúdos da documentação?",
                resposta: [
                    { tipo: 'paragrafo', texto: "A validação utiliza inteligência artificial para analisar os conteúdos elaborados pelo aluno, identificando pontos positivos e possíveis melhorias conforme os critérios de cada seção." },
                    { tipo: 'paragrafo', texto: "A pontuação apresentada possui caráter exclusivamente orientativo, não representa uma nota acadêmica e não garante a aprovação da documentação. A utilização desse recurso é opcional." },
                    { tipo: 'paragrafo', texto: "A avaliação depende da disponibilidade do serviço. Em caso de indisponibilidade, continue editando e use as orientações da seção ou consulte seu mentor." },
                ],
            },
            {
                id: "entrega",
                titulo: "A documentação elaborada no MinhaDoc está pronta para ser entregue ao professor?",
                resposta: [
                    { tipo: 'paragrafo', texto: "Não necessariamente. O MinhaDoc auxilia na elaboração e no aprimoramento dos conteúdos, mas cabe ao aluno revisar as informações, conferir as citações e referências bibliográficas e organizar a documentação conforme o modelo institucional e as orientações do mentor." },
                ],
            },
        ],
    },
    {
        titulo: "Elaboração dos conteúdos",
        perguntas: [
            {
                id: "inicio",
                titulo: "Por onde devo começar a elaboração da minha documentação?",
                resposta: [
                    { tipo: 'paragrafo', texto: "Comece pela compreensão do problema que seu projeto pretende solucionar. A introdução, a justificativa e os objetivos são importantes para estabelecer o direcionamento do projeto. Os demais conteúdos poderão ser elaborados progressivamente, conforme sua evolução." },
                ],
            },
            {
                id: "introducao-justificativa",
                titulo: "Qual é a diferença entre introdução e justificativa?",
                resposta: [
                    { tipo: 'paragrafo', texto: "A introdução apresenta o contexto no qual o projeto está inserido, permitindo que o leitor compreenda o assunto abordado. A justificativa explica por que o projeto é relevante, quais problemas motivaram seu desenvolvimento e quais benefícios ele poderá proporcionar." },
                ],
            },
            {
                id: "objetivos",
                titulo: "Qual é a diferença entre objetivo geral e objetivos específicos?",
                resposta: [
                    { tipo: 'paragrafo', texto: "O objetivo geral representa o principal propósito do projeto. Os objetivos específicos representam resultados intermediários ou etapas necessárias para alcançar esse propósito. Recomenda-se iniciar os objetivos com verbos no infinitivo, como desenvolver, implementar, identificar, analisar e avaliar." },
                ],
            },
            {
                id: "extensao",
                titulo: "Existe uma quantidade mínima de páginas ou parágrafos para cada seção?",
                resposta: [
                    { tipo: 'paragrafo', texto: "Não existe uma quantidade única aplicável a todos os projetos. O conteúdo deverá ser suficiente para atender à finalidade de cada seção, respeitando as orientações do modelo institucional e do mentor. Priorize a qualidade e a relevância das informações, evitando repetições desnecessárias apenas para aumentar o tamanho da documentação." },
                ],
            },
            {
                id: "escrita",
                titulo: "Como devo escrever os textos da minha documentação?",
                resposta: [
                    { tipo: 'paragrafo', texto: "Utilize uma linguagem clara, objetiva e adequada ao contexto acadêmico. Evite expressões informais, opiniões sem fundamentação, afirmações exageradas e termos técnicos que você não compreende. Priorize uma escrita impessoal, mantendo a coerência e a padronização ao longo do documento." },
                    {
                        tipo: 'tabela',
                        titulo: "Exemplos de escrita acadêmica",
                        colunas: ["Evite","Prefira"],
                        linhas: [
                            ["A gente criou um sistema de estoque.","Foi desenvolvido um sistema de gerenciamento de estoque."],
                            ["O sistema ficou muito bom.","O sistema atendeu aos requisitos estabelecidos."],
                            ["Essa tecnologia é a melhor.","Essa tecnologia foi selecionada por atender às necessidades do projeto."],
                        ],
                    },
                    { tipo: 'paragrafo', texto: "Os exemplos são didáticos: afirmações sobre atendimento de requisitos e resultados devem corresponder ao que foi efetivamente verificado." },
                ],
            },
            {
                id: "funcionalidades-planejadas",
                titulo: "Como devo documentar funcionalidades que ainda não foram desenvolvidas?",
                resposta: [
                    { tipo: 'paragrafo', texto: "Diferencie claramente aquilo que já foi realizado daquilo que ainda está planejado. Funcionalidades previstas podem ser apresentadas nos requisitos, no planejamento ou nas perspectivas futuras, conforme o contexto. Não apresente como concluídas atividades que ainda não foram executadas." },
                ],
            },
            {
                id: "encerramento",
                titulo: "Qual é a diferença entre resultados e discussões, perspectivas futuras e considerações finais?",
                resposta: [
                    {
                        tipo: 'lista',
                        itens: [
                            "Resultados e discussões: apresenta e analisa os resultados obtidos durante o desenvolvimento.",
                            "Perspectivas futuras: apresenta possíveis melhorias e evoluções do projeto.",
                            "Considerações finais: sintetiza o trabalho realizado, retomando os objetivos e as principais conclusões.",
                        ],
                    },
                ],
            },
        ],
    },
    {
        titulo: "Pesquisa científica e fundamentação",
        perguntas: [
            {
                id: "onde-citar",
                titulo: "Em quais seções da documentação devo utilizar referências bibliográficas?",
                resposta: [
                    { tipo: 'paragrafo', texto: "As referências são especialmente importantes na introdução, justificativa, revisão de literatura e comparativo de tecnologias. Entretanto, devem ser utilizadas em qualquer seção que apresente conceitos, dados, metodologias ou informações provenientes de outras fontes." },
                    { tipo: 'paragrafo', texto: "Não é necessário inserir citações em todas as partes da documentação, principalmente quando estiver descrevendo atividades realizadas pelo próprio grupo." },
                ],
            },
            {
                id: "quantidade-artigos",
                titulo: "Existe uma quantidade mínima de artigos científicos que devo utilizar?",
                resposta: [
                    { tipo: 'paragrafo', texto: "A quantidade de artigos dependerá das características do projeto e das orientações do mentor. O mais importante é que as fontes utilizadas sejam confiáveis, relevantes e suficientes para fundamentar as informações apresentadas." },
                    { tipo: 'paragrafo', texto: "Utilizar muitas referências sem relação direta com o projeto não significa possuir uma fundamentação de qualidade." },
                ],
            },
            {
                id: "fontes-tecnicas",
                titulo: "Posso utilizar sites e documentações oficiais como referências bibliográficas?",
                resposta: [
                    { tipo: 'paragrafo', texto: "Sim. Documentações oficiais, publicações institucionais e materiais técnicos confiáveis podem ser utilizados, especialmente para fundamentar informações relacionadas às tecnologias empregadas." },
                    { tipo: 'paragrafo', texto: "Entretanto, para contextualizar problemas, apresentar pesquisas e fundamentar conceitos acadêmicos, recomenda-se priorizar artigos científicos e outras publicações acadêmicas." },
                ],
            },
            {
                id: "citacao-indireta",
                titulo: "Preciso citar a fonte mesmo quando escrevo com minhas próprias palavras?",
                resposta: [
                    { tipo: 'paragrafo', texto: "Sim. Quando uma informação, conceito ou ideia é obtida de outra fonte, sua autoria deverá ser reconhecida, mesmo que o conteúdo seja apresentado com suas próprias palavras. Essa prática é denominada citação indireta." },
                    { tipo: 'paragrafo', texto: "Informações provenientes de outras fontes não se tornam de sua autoria simplesmente por terem sido reescritas." },
                ],
            },
        ],
    },
    {
        titulo: "Formatação e organização",
        perguntas: [
            {
                id: "modelo",
                titulo: "Quais configurações de formatação devo utilizar na documentação?",
                resposta: [
                    { tipo: 'paragrafo', texto: "Utilize o modelo institucional disponibilizado para os projetos interdisciplinares. Ele deverá servir como referência para a configuração das margens, fontes, tamanhos, espaçamentos, títulos e demais elementos do documento." },
                    { tipo: 'paragrafo', texto: "Evite alterar a formatação original do modelo sem orientação do mentor." },
                ],
            },
            {
                id: "elementos-visuais",
                titulo: "Como devo inserir imagens, diagramas, gráficos e quadros na documentação?",
                resposta: [
                    { tipo: 'paragrafo', texto: "Os elementos visuais devem possuir identificação, numeração, título e indicação da fonte. Também devem ser mencionados e contextualizados no texto, permitindo que o leitor compreenda sua finalidade." },
                    { tipo: 'paragrafo', texto: "A indicação da fonte deverá considerar a origem do material:" },
                    {
                        tipo: 'tabela',
                        titulo: "Exemplos de identificação da fonte",
                        colunas: ["Origem","Exemplo de identificação"],
                        linhas: [
                            ["Produzido pelos alunos","Fonte: Elaborado pelos autores (2026)."],
                            ["Obtido de outra publicação","Fonte: Sobrenome do autor (ano)."],
                            ["Adaptado de outra publicação","Fonte: Adaptado de Sobrenome do autor (ano)."],
                            ["Produzido com auxílio de IA","Fonte: Elaborado com o auxílio da inteligência artificial NOME_DA_IA (ANO)."],
                        ],
                    },
                    { tipo: 'paragrafo', texto: "Substitua NOME_DA_IA pelo nome da ferramenta efetivamente utilizada e ANO pelo ano de produção do material. Exemplo ilustrativo: Fonte: Elaborado com o auxílio da inteligência artificial ChatGPT (2026)." },
                    { tipo: 'paragrafo', texto: "A utilização de inteligência artificial na produção de elementos visuais deverá ser declarada de maneira transparente. O aluno permanece responsável pela veracidade das informações e pela compreensão do conteúdo apresentado. Essa orientação não representa um incentivo à geração de materiais por IA e não dispensa o cumprimento das orientações do mentor nem a identificação de outras fontes utilizadas." },
                ],
            },
            {
                id: "revisao",
                titulo: "O que devo revisar antes de entregar minha documentação?",
                resposta: [
                    { tipo: 'paragrafo', texto: "Antes da entrega, verifique se os conteúdos representam o projeto efetivamente desenvolvido, se as informações estão corretas e se a documentação atende às orientações institucionais." },
                    {
                        tipo: 'lista',
                        itens: [
                            "Preenchimento das seções solicitadas pelo mentor.",
                            "Ortografia, gramática e clareza dos textos.",
                            "Coerência entre objetivos, desenvolvimento e resultados.",
                            "Existência e validade das referências bibliográficas.",
                            "Correspondência entre citações e referências.",
                            "Identificação, fonte e qualidade das imagens, quadros e diagramas.",
                            "Formatação conforme o modelo institucional.",
                            "Atualização do sumário existente no modelo e da numeração das páginas.",
                            "Compreensão de todos os conteúdos apresentados.",
                        ],
                    },
                ],
            },
        ],
    },
];
