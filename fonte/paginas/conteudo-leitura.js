import { elemento } from '../componentes/elementos.js';
import { icone } from '../componentes/icones.js';

export function secaoLeitura(titulo, ...conteudo) {
    return elemento('section', { class: 'painel secao-leitura' }, elemento('h2', {}, titulo), ...conteudo);
}

export const paragrafo = (texto) => elemento('p', {}, texto);

export function listaLeitura(itens, ordenada = false) {
    return elemento(ordenada ? 'ol' : 'ul', {}, ...itens.map((item) => elemento('li', {}, item)));
}

export function tabelaLeitura(titulo, colunas, linhas) {
    return elemento('div', { class: 'rolagem-tabela', tabindex: '0', role: 'region', 'aria-label': titulo },
        elemento('table', { class: 'tabela-leitura', 'aria-label': titulo },
            elemento('thead', {}, elemento('tr', {},
                ...colunas.map((coluna) => elemento('th', { scope: 'col' }, coluna)))),
            elemento('tbody', {}, ...linhas.map(([assunto, ...celulas]) => elemento('tr', {},
                elemento('th', { scope: 'row' }, assunto), ...celulas.map((celula) => elemento('td', {}, celula)))))));
}

export const destaque = (...conteudo) => elemento('p', { class: 'aviso' }, ...conteudo);
export const exemploLeitura = (...conteudo) => elemento('p', { class: 'exemplo-leitura' }, ...conteudo);
export const alertaLeitura = (...conteudo) => elemento('p', { class: 'aviso aviso-alerta' }, icone('alerta'),
    elemento('span', {}, ...conteudo));
