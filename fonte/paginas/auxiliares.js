import { elemento } from '../componentes/elementos.js';
import { fontesPesquisa, ferramentas, listaLinks } from './catalogo.js';
import { pesquisaCientifica } from './pesquisa-cientifica.js';
import { inteligenciaArtificial } from './inteligencia-artificial.js';
import { ferramentasMateriais } from './ferramentas-materiais.js';
import { perguntasFrequentes } from './perguntas-frequentes.js';

export { fontesPesquisa, ferramentas, listaLinks };

export const paginas = [pesquisaCientifica, inteligenciaArtificial, ferramentasMateriais, perguntasFrequentes];

export function mostrarLeitura(pagina) {
    return elemento('article', { class: 'leitura' },
        elemento('header', { class: 'abertura-leitura' },
            elemento('h1', { tabindex: '-1' }, pagina.titulo),
            elemento('p', { class: 'descricao' }, pagina.descricao)),
        ...pagina.mostrar());
}
