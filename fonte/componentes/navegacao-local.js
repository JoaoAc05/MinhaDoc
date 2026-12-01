import { elemento } from './elementos.js';

export function linkAtual(texto, href, ativo) {
    return elemento('a', { href, ...(ativo ? { 'aria-current': 'page' } : {}) }, texto);
}

export function listaNavegacao(paginas, rota, ativa) {
    return elemento('ul', { class: 'sumario' }, ...paginas.map((pagina) =>
        elemento('li', {}, linkAtual(pagina.titulo, rota(pagina.id), pagina === ativa))));
}
