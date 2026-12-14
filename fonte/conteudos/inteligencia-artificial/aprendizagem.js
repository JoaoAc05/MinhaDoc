import { exemploLeitura, listaLeitura, paragrafo, secaoLeitura, tabelaLeitura } from '../../paginas/conteudo-leitura.js';

const areas = [
    ['Engenharia de software', 'Entender conceitos, metodologias e etapas de desenvolvimento.'],
    ['Arquitetura de software', 'Compreender padrões arquiteturais e suas características.'],
    ['Programação', 'Entender estruturas, algoritmos e conceitos de programação.'],
    ['Prototipação', 'Conhecer princípios de usabilidade e experiência do usuário.'],
    ['Requisitos', 'Compreender requisitos funcionais e não funcionais.'],    
    ['Banco de dados', 'Entender relacionamentos, normalização e integridade dos dados.'],
    ['Segurança', 'Conhecer vulnerabilidades e princípios de proteção.'],
    ['Pesquisa científica', 'Esclarecer conceitos e identificar termos de pesquisa.'],
    ['Documentação', 'Auxiliar com a busca de referências científicas.'],
];

export const aprendizagem = {
    id: 'aprendizagem',
    titulo: 'IA como apoio à aprendizagem',
    descricao: 'Use a IA como recurso opcional para compreender assuntos estudados na graduação.',
    mostrar: () => [
        secaoLeitura('Como a IA pode contribuir para sua formação?',
            paragrafo('Priorize materiais didáticos, fontes confiáveis e o acompanhamento do mentor. Quando recorrer à IA, concentre a pergunta no conceito que você precisa entender.'),
            tabelaLeitura('Áreas e formas de estudar', ['Área', 'Apoio à compreensão'], areas)),
        secaoLeitura('Aprender VS delegar',
            exemploLeitura('Exemplo fictício: StockManager, sistema de gerenciamento de estoque. Os pedidos de delegação ilustram condutas inadequadas.'),
            tabelaLeitura('Exemplos do StockManager', ['Área', 'Delegação inadequada', 'Pergunta voltada à aprendizagem'], [
                ['Requisitos', 'Crie todos os requisitos do meu sistema de estoque.', 'Qual é a diferença entre requisitos funcionais e não funcionais? Como posso identificá-los?'],
                ['Banco de dados', 'Crie o DER do meu sistema de estoque.', 'Como funcionam os relacionamentos de um para muitos e muitos para muitos?'],
                ['Programação', 'Implemente o controle de entradas e saídas do meu sistema.', 'O que são transações em bancos de dados e como contribuem para a integridade das informações?'],
                ['Arquitetura', 'Defina e desenvolva toda a arquitetura do meu sistema.', 'Quais são as características de uma arquitetura em camadas e quais problemas ela busca solucionar?'],
            ])),
        secaoLeitura('Processo de aprendizagem recomendado', listaLeitura([
            'Identifique a dúvida. Qual conhecimento você precisa adquirir?',
            'Estude o assunto com materiais didáticos, fontes confiáveis e seu mentor.',
            'Esclareça dúvidas. Se precisar, use IA como apoio complementar.',
            'Confira a validade das informações e explique o conceito com suas palavras.',
            'Aplique o que aprendeu e desenvolva sua solução por conta própria.',
            'Teste, revise e explique as decisões que tomou.',
        ], true)),
    ],
};
