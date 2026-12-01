import { destaque, listaLeitura, paragrafo, secaoLeitura, tabelaLeitura } from '../../paginas/conteudo-leitura.js';

export const visaoGeral = {
    id: 'visao-geral',
    titulo: 'Visão geral',
    descricao: 'Use a pesquisa para compreender o problema, conhecer soluções e fundamentar as decisões do seu produto de software.',
    mostrar: () => [
        secaoLeitura('Pesquisa científica no desenvolvimento de software',
            paragrafo('Pesquisar é buscar informações confiáveis para entender um problema e tomar decisões fundamentadas. No Projeto Interdisciplinar, isso ajuda a identificar necessidades dos usuários, escolher tecnologias e explicar as decisões da equipe.'),
            paragrafo('O valor da pesquisa está em compreender o assunto e aplicar o que você aprendeu ao produto.')),
        secaoLeitura('Por que pesquisar?', listaLeitura([
            'Compreender o problema que o sistema pretende resolver.',
            'Identificar necessidades e dificuldades dos usuários.',
            'Conhecer soluções e tecnologias existentes.',
            'Fundamentar escolhas técnicas e metodológicas.',
            'Justificar a relevância do projeto e discutir seus resultados.',
        ])),
        secaoLeitura('Que tipo de informação utilizar?',
            tabelaLeitura('Tipos de fonte e usos', ['Fonte', 'Quando utilizar'], [
                ['Artigos científicos e trabalhos de congressos', 'Fundamentar conceitos, problemas, soluções e resultados.'],
                ['Livros acadêmicos', 'Compreender fundamentos e conceitos consolidados.'],
                ['Documentações oficiais', 'Explicar características, versões e funcionamento de tecnologias.'],
                ['Relatórios de instituições confiáveis', 'Apresentar dados, indicadores e informações sobre o setor.'],
                ['Blogs, fóruns e tutoriais', 'Aprender procedimentos práticos. Para fundamentação científica, priorize fontes acadêmicas.'],
            ])),
        secaoLeitura('Como começar',
            paragrafo('Defina o que precisa entender, procure fontes relacionadas e leia as partes relevantes. Registre a origem da informação e explique como ela contribui para seu projeto.'),
            destaque('Desenvolver um produto também envolve compreender por que ele deve existir e por que as soluções escolhidas são adequadas.')),
    ],
};
