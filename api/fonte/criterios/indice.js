const criterios = (itens) => itens.map(([id, orientacao, peso]) => ({ id, orientacao, peso }));

const padrao = (escopo, evidencia) => criterios([
    ['escopo', escopo, 40],
    ['evidencias', evidencia, 35],
    ['clareza', 'Avalie clareza, objetividade, coerência e especificidade da escrita.', 25],
]);

export const rubricas = {
    resumo: padrao('Avalie síntese do objetivo, método, resultados e conclusões cabíveis à etapa.', 'Considere 200–300 palavras, parágrafo único e ausência de dados inventados.'),
    'palavras-chave': padrao('Avalie relevância e especificidade dos termos em relação ao tema.', 'Considere três a cinco termos distintos, ordem alfabética e minúsculas quando cabíveis.', 'As palavras utilizadas aqui devem ser distintas das palavras do título.'),
    introducao: padrao('Avalie contextualização, delimitação do problema e apresentação do projeto.', 'Considere pelo menos dois parágrafos e atribuição de dados e tendências.'),
    justificativa: criterios([
        ['problema', 'Identificação do gargalo ou da falha concreta.', 20],
        ['relevancia', 'Relevância para o público e para o contexto do projeto.', 25],
        ['fundamentacao', 'Fundamentação das afirmações.', 25],
        ['beneficios', 'Ganhos técnicos e acadêmicos concretos.', 20],
        ['clareza', 'Clareza e objetividade da escrita.', 10],
    ]),
    objetivos: padrao('Avalie se o texto introduz e delimita a finalidade do projeto.', 'Examine a ligação entre a finalidade e as etapas descritas.'),
    'objetivo-geral': padrao('Avalie finalidade central, público e objeto da solução.', 'Verifique verbo de ação, delimitação e viabilidade.'),
    'objetivos-especificos': padrao('Avalie se as etapas contribuem para a finalidade do projeto.', 'Considere verbos no infinitivo, observabilidade e ausência de duplicidade.'),
    'revisao-literatura': padrao('Avalie organização e conexão da teoria com o projeto.', 'Considere atribuição de fontes, profundidade e coerência das citações.'),
    'topicos-envolvidos': padrao('Avalie profundidade e pertinência dos conceitos técnicos.', 'Examine aplicação ao projeto e sustentação por fontes identificáveis.'),
    'comparativo-tecnologias': padrao('Avalie pertinência das alternativas e comparabilidade dos critérios.', 'Examine evidências apresentadas e implicações para o projeto.'),
    'materiais-metodos': padrao('Avalie contextualização, materiais e procedimentos.', 'Examine sequência, justificativa e possibilidade de reprodução.'),
    'coleta-requisitos': padrao('Avalie os métodos de coleta e análise adotados.', 'Examine relação entre evidência coletada e requisito, considerando a etapa.'),
    requisitos: padrao('Avalie se o texto delimita o escopo do sistema.', 'Examine distinção entre funções, qualidades e restrições.'),
    'requisitos-funcionais': criterios([
        ['funcionalidade', 'A função descreve comportamento do sistema.', 25],
        ['objetividade', 'A descrição é objetiva.', 25],
        ['escopo', 'O requisito é pertinente ao projeto.', 20],
        ['verificabilidade', 'O comportamento pode ser testado.', 20],
        ['organizacao', 'Códigos e descrições são distintos e organizados.', 10],
    ]),
    'requisitos-nao-funcionais': padrao('Avalie se os registros descrevem qualidades ou restrições.', 'Examine métricas, condições e possibilidade de verificação.'),
    metodologia: padrao('Avalie práticas, etapas e organização do desenvolvimento.', 'Examine ligação entre método, entregas e estado real do projeto.'),
    'resultados-discussao': padrao('Avalie interpretação textual dos resultados frente aos objetivos.', 'Examine evidências, condições e limitações; não avalie imagens.'),
    'perspectivas-futuras': padrao('Avalie pertinência e viabilidade das evoluções sugeridas.', 'Examine relação com limitações e oportunidades observadas.'),
    'consideracoes-finais': padrao('Avalie retomada dos objetivos, limites e aprendizados.', 'Examine coerência com resultados apresentados e tecnologias empregadas.'),
};
