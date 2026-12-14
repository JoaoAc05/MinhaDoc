import { elemento, linkExterno } from '../componentes/elementos.js';

export const fontesPesquisa = {
    'Google Acadêmico': 'https://scholar.google.com.br/',
    SciELO: 'https://www.scielo.br/',
    'Portal CAPES': 'https://www.periodicos.capes.gov.br/',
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
    Paint: 'https://paint.js.org/',
    Miro: 'https://miro.com/',
    Swagger: 'https://swagger.io/',
    TinkerCad: 'https://www.tinkercad.com/',
};

export function listaLinks(nomes, catalogo) {
    return elemento('ul', { class: 'recursos' }, ...nomes.map((nome) =>
        elemento('li', {}, linkExterno(nome, catalogo[nome]))));
}
