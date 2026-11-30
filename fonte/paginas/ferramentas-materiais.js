import { elemento, linkExterno } from '../componentes/elementos.js';
import { ferramentas } from './catalogo.js';
import { paragrafo, secaoLeitura } from './conteudo-leitura.js';

const grupos = [
    ['Diagramas de sistema', [
        ['Draw.io', 'Desenhe fluxogramas, casos de uso e diagramas de arquitetura.'],
        ['PlantUML', 'Descreva diagramas UML em texto para versioná-los com o projeto.'],
        ['Mermaid', 'Documente fluxos e relações com diagramas escritos em texto.'],
    ]],
    ['Modelagem de dados', [
        ['brModelo Web', 'Modele entidades, atributos e relacionamentos em um DER.'],
        ['dbdiagram.io', 'Explore tabelas e relacionamentos a partir da descrição do esquema.'],
    ]],
    ['Protótipos e colaboração visual', [
        ['Figma', 'Esboce telas e simule os principais fluxos da interface.'],
        ['Whimsical', 'Organize ideias e esboce fluxos com a equipe.'],
        ['Lucidchart', 'Crie diagramas e revise a representação dos processos.'],
    ]],
    ['Organização de referências', [
        ['Zotero', 'Guarde e organize os dados das fontes consultadas. Confira os metadados antes de citar.'],
    ]],
];

export const ferramentasMateriais = {
    id: 'ferramentas',
    titulo: 'Ferramentas e materiais',
    descricao: 'Escolha ferramentas para os artefatos que sua equipe precisa discutir com o mentor.',
    mostrar: () => [
        elemento('div', { class: 'grade-leitura' }, ...grupos.map(([titulo, itens]) =>
            secaoLeitura(titulo, elemento('dl', { class: 'catalogo-leitura' },
                ...itens.flatMap(([nome, descricao]) => [
                    elemento('dt', {}, linkExterno(nome, ferramentas[nome])),
                    elemento('dd', {}, descricao),
                ]))))),
        secaoLeitura('Modelo institucional',
            paragrafo('Use a versão vigente do modelo de documentação indicada pelo mentor. O arquivo revisado para download no MinhaDoc está pendente.')),
    ],
};
