import { elemento } from '../componentes/elementos.js';

export function secaoLeitura(titulo, ...conteudo) {
    return elemento('section', { class: 'painel secao-leitura' }, elemento('h2', {}, titulo), ...conteudo);
}

export const paragrafo = (texto) => elemento('p', {}, texto);

export function listaLeitura(itens, ordenada = false) {
    return elemento(ordenada ? 'ol' : 'ul', {}, ...itens.map((item) => elemento('li', {}, item)));
}
