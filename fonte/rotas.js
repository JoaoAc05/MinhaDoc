import { secoes } from './secoes/indice.js';
import { paginas } from './paginas/auxiliares.js';

export const rotaSecao = (identificador) => '#/documentacao/' + identificador;

export function resolverRota(fragmento) {
    if (fragmento === '#/configuracao') return { configuracao: true };
    for (const grupo of paginas) {
        if (fragmento === '#/' + grupo.id) {
            return grupo.paginas ? { pagina: grupo.paginas[0], grupo } : { pagina: grupo };
        }
        const pagina = grupo.paginas?.find(({ id }) => fragmento === grupo.rota(id));
        if (pagina) return { pagina, grupo };
    }
    const secao = secoes.find(({ identificador }) => fragmento === rotaSecao(identificador));
    return { secao: secao ?? secoes[0] };
}
