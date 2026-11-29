import { elemento, linkExterno } from '../componentes/elementos.js';

export const fontesPesquisa = {
    'Google Acadêmico': 'https://scholar.google.com.br/',
    SciELO: 'https://scielo.br/',
    'Portal CAPES': 'https://periodicos.capes.gov.br/',
};

export const ferramentas = {
    'Draw.io': 'https://app.diagrams.net/',
    'brModelo Web': 'https://brmodeloweb.com/',
    'dbdiagram.io': 'https://dbdiagram.io/',
    Figma: 'https://figma.com/',
    PlantUML: 'https://plantuml.com/',
    Zotero: 'https://zotero.org/',
    Whimsical: 'https://whimsical.com/',
    Lucidchart: 'https://lucid.app/lucidchart',
    Mermaid: 'https://mermaid.live/',
};

export function listaLinks(nomes, catalogo) {
    return elemento('ul', { class: 'recursos' }, ...nomes.map((nome) =>
        elemento('li', {}, linkExterno(nome, catalogo[nome]))));
}

function formularioFaq() {
    const perguntas = [
        ['Como formato o trabalho no Word?', 'Use os estilos de título e siga o modelo institucional vigente. O download do modelo atualizado está pendente.'],
        ['Como registro uma citação?', 'Identifique a fonte original e mantenha a correspondência entre cada citação e a lista de referências.'],
        ['Que ferramentas posso usar?', 'A página Ferramentas e materiais reúne opções para diagramas, protótipos e referências.'],
        ['Posso usar IA?', 'Use-a para revisar o raciocínio e levantar perguntas. Confira as fontes originais e preserve sua autoria.'],
        ['Onde ficam os meus textos?', 'Neste navegador, enquanto os dados locais estiverem disponíveis. Exporte um backup JSON para transferir ou recuperar o projeto.'],
    ];
    return elemento('div', { class: 'painel' }, ...perguntas.map(([pergunta, resposta]) =>
        elemento('details', {}, elemento('summary', {}, pergunta), elemento('p', {}, resposta))));
}

export const paginas = [
    {
        id: 'pesquisa-cientifica',
        titulo: 'Pesquisa científica',
        descricao: 'Busque pelo conceito central e por sinônimos. Confira autoria, data e método. Leia a fonte original antes de citar e registre os dados da publicação.',
        mostrar: () => listaLinks(Object.keys(fontesPesquisa), fontesPesquisa),
    },
    {
        id: 'inteligencia-artificial',
        titulo: 'Inteligência artificial',
        descricao: 'Use IA externa para pedir perguntas, apontamentos de clareza e sugestões de pesquisa. Confira afirmações e referências nas fontes originais e preserve sua autoria.',
        mostrar: () => elemento('p', { class: 'aviso' }, 'Ao solicitar uma avaliação, confira os dados enviados ao Gemini. O feedback orienta a revisão e não atribui nota acadêmica.'),
    },
    {
        id: 'ferramentas',
        titulo: 'Ferramentas e materiais',
        descricao: 'Consulte ferramentas externas para diagramas, protótipos e referências com apoio do mentor.',
        mostrar: () => elemento('div', {},
            listaLinks(Object.keys(ferramentas), ferramentas),
            elemento('p', { class: 'aviso' }, 'Download do modelo institucional atualizado pendente.')),
    },
    {
        id: 'perguntas-frequentes',
        titulo: 'Perguntas frequentes',
        descricao: 'Dúvidas comuns sobre escrita, ferramentas e uso do MinhaDoc.',
        mostrar: formularioFaq,
    },
];
