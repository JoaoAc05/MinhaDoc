import { elemento, linkExterno } from '../componentes/elementos.js';
import { fontesPesquisa } from './catalogo.js';
import { listaLeitura, paragrafo, secaoLeitura } from './conteudo-leitura.js';

export const pesquisaCientifica = {
    id: 'pesquisa-cientifica',
    titulo: 'Pesquisa científica',
    descricao: 'Encontre fontes que sustentem o problema, os conceitos e as decisões do seu Projeto Interdisciplinar.',
    mostrar: () => [
        secaoLeitura('Onde pesquisar', elemento('dl', { class: 'catalogo-leitura' },
            elemento('dt', {}, linkExterno('Google Acadêmico', fontesPesquisa['Google Acadêmico'])),
            elemento('dd', {}, 'Explore trabalhos por tema e siga as citações para encontrar estudos relacionados.'),
            elemento('dt', {}, linkExterno('SciELO', fontesPesquisa.SciELO)),
            elemento('dd', {}, 'Encontre artigos de periódicos em acesso aberto, incluindo publicações brasileiras.'),
            elemento('dt', {}, linkExterno('Portal CAPES', fontesPesquisa['Portal CAPES'])),
            elemento('dd', {}, 'Busque periódicos e bases acadêmicas. A disponibilidade de parte do acervo depende do seu acesso institucional.'))),
        secaoLeitura('Da pergunta à fonte', listaLeitura([
            'Delimite uma pergunta. Exemplo para o StockManager: como pequenos comércios registram e rastreiam movimentações de estoque?',
            'Teste palavras-chave em português e inglês, como “controle de estoque”, “rastreabilidade” e “inventory management”. Combine termos e use aspas para buscar expressões exatas.',
            'Leia título e resumo para selecionar trabalhos pertinentes. Confira autoria, veículo, data e o contexto em que o estudo foi realizado.',
            'Leia o texto original. Registre o método, o resultado pertinente e as limitações. Diferencie o que o artigo sustenta do que sua equipe está propondo.',
            'Anote autoria, título, ano e DOI ou URL da fonte. Ao escrever, confira se a citação sustenta a afirmação e corresponde à lista de referências.',
        ], true)),
        secaoLeitura('Citações na escrita',
            paragrafo('Use citação indireta quando explicar uma ideia com suas próprias palavras. Use citação direta quando a formulação original for importante e registre a página ou a localização, quando disponível.'),
            paragrafo('Siga o modelo institucional vigente para formatar as citações e as referências. Confira cada referência no documento original antes da entrega.')),
    ],
};
