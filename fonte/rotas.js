import { secoes } from './secoes/indice.js';
import { paginas } from './paginas/auxiliares.js';

export const rotaSecao = (identificador) => '#/documentacao/' + identificador;

export function resolverRota(fragmento) {
    const pagina = paginas.find(({ id }) => fragmento === '#/' + id);
    if (pagina) return { pagina };
    const secao = secoes.find(({ identificador }) => fragmento === rotaSecao(identificador));
    return { secao: secao ?? secoes[0] };
}
