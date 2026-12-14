import { elemento, linkExterno } from '../componentes/elementos.js';
import { icone } from '../componentes/icones.js';
import { ferramentas } from './catalogo.js';
import { paragrafo, secaoLeitura } from './conteudo-leitura.js';

const grupos = [
    ['Diagramas de sistema', [
        ['Lucidchart', 'Crie diagramas e revise a representação dos processos.'],
        ['Whimsical', 'Organize ideias e esboce fluxos com a equipe.'],        
        ['Draw.io', 'Desenhe fluxogramas, casos de uso e diagramas de arquitetura.'],
    ]],
    ['Modelagem de dados', [
        ['dbdiagram.io', 'Explore tabelas e relacionamentos a partir da descrição do esquema.'],
        ['Miro', 'Modele suas tabelas e diagramas com a equipe.'],
        ['Swagger', 'Documente e teste APIs REST.'],
    ]],
    ['Protótipos e colaboração visual', [
        ['Figma', 'Esboce telas e simule os principais fluxos da interface.'],
        ['TinkerCad', 'Crie protótipos de circuitos eletrônicos e simule o comportamento.'],
        ['Paint', 'Esboce telas e faça wireframes.'],
    ]],
    ['Organização de referências', [
        ['Zotero', 'Guarde e organize os dados das fontes consultadas. Confira os metadados antes de citar.'],
    ]],
];

function mostrarFerramenta(nome, descricao) {
    const link = linkExterno(nome, ferramentas[nome]);
    link.className = 'com-icone';
    link.prepend(icone('ferramentas'));
    link.append(icone('externo'));
    link.setAttribute('aria-label', nome + ' (abre em nova aba)');
    return [elemento('dt', {}, link), elemento('dd', {}, descricao)];
}

function modeloInstitucional() {
    const arquivo = 'modelo-documentacao-2026.docx';
    return secaoLeitura('Modelo institucional',
        paragrafo('Use a versão vigente do modelo de documentação indicada pelo mentor.'),
        elemento('a', { class: 'botao-link botao-primario com-icone', download: arquivo,
            href: import.meta.env.BASE_URL + 'materiais/' + arquivo }, icone('importar'), 'Baixar modelo institucional (DOCX)'));
}

export const ferramentasMateriais = {
    id: 'ferramentas',
    titulo: 'Ferramentas e materiais',
    descricao: 'Escolha ferramentas para os artefatos que sua equipe precisa discutir com o mentor.',
    mostrar: () => [
        modeloInstitucional(),
        elemento('div', { class: 'grade-leitura grade-ferramentas' }, ...grupos.map(([titulo, itens]) =>
            secaoLeitura(titulo, elemento('dl', { class: 'catalogo-leitura' },
                ...itens.flatMap(([nome, descricao]) => mostrarFerramenta(nome, descricao)))))),
    ],
};
