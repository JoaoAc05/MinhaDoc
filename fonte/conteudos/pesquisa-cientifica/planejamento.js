import { elemento } from '../../componentes/elementos.js';
import { destaque, listaLeitura, paragrafo, secaoLeitura, tabelaLeitura } from '../../paginas/conteudo-leitura.js';

const buscas = [
    ['Combinar termos', 'gestão de estoque pequenas empresas', 'Relacionar assuntos.'],
    ['Aspas', '"gestão de estoque"', 'Procurar uma expressão exata.'],
    ['Alternativas (OR)', '"inventory management" OR "inventory control"', 'Buscar termos semelhantes.'],
    ['Exclusão no Google Acadêmico', '"gestão de estoque" -agricultura', 'Reduzir resultados indesejados.'],
    ['Busca em inglês', '"inventory management" "small businesses"', 'Encontrar publicações internacionais.'],
    ['Filtro por ano', 'Últimos cinco anos, quando pertinente', 'Encontrar informações mais recentes.'],
];

export const planejamento = {
    id: 'planejamento',
    titulo: 'Planejando sua pesquisa',
    descricao: 'Transforme dúvidas do projeto em termos de busca e selecione fontes que ajudem a tomar decisões.',
    mostrar: () => [
        secaoLeitura('Saiba o que precisa pesquisar',
            paragrafo('Divida o tema do projeto em assuntos menores. Para cada dúvida, escolha palavras-chave específicas.'),
            destaque('Exemplo fictício: StockManager — Desenvolvimento de um Sistema Web para Gerenciamento de Estoque de Pequenas Empresas.'),
            tabelaLeitura('Perguntas e termos do StockManager', ['O que preciso entender?', 'Termos para pesquisar'], [
                ['Quais dificuldades existem no controle de estoque?', 'gestão de estoque, controle manual, pequenas empresas'],
                ['Como sistemas podem auxiliar nesse problema?', 'sistemas de informação, informatização de estoques'],
                ['Quais tecnologias podem ser utilizadas?', 'sistemas web, banco de dados relacional, arquitetura de software'],
            ])),
        secaoLeitura('Melhore suas buscas',
            paragrafo('Combine conceitos específicos e experimente termos em inglês para ampliar a busca em tecnologia.'),
            tabelaLeitura('Estratégias de busca', ['Estratégia', 'Exemplo', 'Finalidade'],
                buscas.map(([estrategia, exemplo, finalidade]) => [estrategia, elemento('code', {}, exemplo), finalidade])),
            paragrafo('Em bases que aceitam operadores booleanos, AND combina conceitos, OR busca alternativas e NOT exclui termos. No Google Acadêmico, termos separados normalmente já são combinados, e o sinal de menos permite exclusões. A sintaxe varia entre plataformas.'),
            paragrafo('Se houver muitos resultados, acrescente um conceito ou use filtros. Se houver poucos, retire termos, teste sinônimos ou amplie o período. Consulte também as referências de um artigo relevante.')),
        secaoLeitura('Escolha fontes confiáveis',
            listaLeitura([
                'Relevância: a fonte responde a uma dúvida do projeto?',
                'Autoria e origem: autores, instituição, periódico ou evento estão identificados?',
                'Evidências: o material explica como chegou às conclusões ou aponta fontes que as sustentam?',
                'Atualidade: a informação ainda é válida? Tecnologias mudam rapidamente, enquanto conceitos clássicos podem continuar relevantes.',
                'Rastreabilidade: consigo localizar a publicação original e conferir título, autores, ano e DOI ou endereço?',
            ]),
            paragrafo('Para fundamentação científica, prefira trabalhos avaliados por especialistas. DOI, número de citações e ano, isoladamente, não garantem qualidade.')),
        secaoLeitura('Leia e aproveite o conteúdo',
            paragrafo('Use título e resumo para avaliar a relevância. Leia a conclusão e as partes necessárias para entender a metodologia, as evidências e os resultados que você pretende usar.'),
            paragrafo('Anote título, autores, ano, endereço e a ideia relevante. Para trechos literais, registre também a página ou localização. Explique a informação com suas palavras e relacione-a ao produto.'),
            destaque('Poucas fontes pertinentes, compreendidas e bem utilizadas são mais úteis do que uma lista longa sem relação com o projeto.')),
    ],
};
