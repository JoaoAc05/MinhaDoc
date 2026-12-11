import { secoes } from '../secoes/indice.js';
import { paginas } from '../paginas/auxiliares.js';
import { rotaSecao } from '../rotas.js';
import { elemento } from './elementos.js';
import { linkAtual } from './navegacao-local.js';

export function tituloCompleto({ numero, titulo }) {
    return numero ? numero + ' ' + titulo : titulo;
}

export function cabecalho(rota) {
    const links = [
        linkAtual('Documentação', rotaSecao('identificacao'), Boolean(rota.secao)),
        ...paginas.map(({ id, titulo }) => linkAtual(titulo, '#/' + id, (rota.grupo ?? rota.pagina)?.id === id)),
        elemento('a', { href: '#/configuracao', 'aria-label': 'Configuração', title: 'Configuração',
            class: 'icone-configuracao', ...(rota.configuracao ? { 'aria-current': 'page' } : {}) },
        elemento('span', { 'aria-hidden': 'true' }, '⚙️')),
    ];
    return elemento('header', { class: 'cabecalho' },
        elemento('div', { class: 'barra' },
            elemento('div', { class: 'marca' },
                elemento('img', {
                    class: 'logo-curso',
                    src: import.meta.env.BASE_URL + 'recursos/logo-ads.png',
                    width: '60',
                    height: '60',
                    alt: '',
                }),
                elemento('div', { class: 'nome-marca' }, elemento('strong', {}, 'MinhaDoc'),
                    elemento('span', {}, 'ADS · UNIFASIPE'))),
            elemento('nav', { class: 'navegacao-superior', 'aria-label': 'Navegação principal' }, ...links)));
}

export function painelLateral(titulo, lista, ...complementos) {
    return elemento('aside', { class: 'lateral' },
        elemento('nav', { 'aria-label': titulo }, elemento('h2', {}, titulo), lista), ...complementos);
}

export function menuLateral(ativa, arquivos) {
    const grupos = Array.from({ length: 3 }, () => null);
    const lista = elemento('ul', { class: 'sumario' });
    for (const [indice, secao] of secoes.entries()) {
        const nivel = secao.numero?.split('.').length ?? 1;
        const destino = grupos[nivel - 1] ?? lista;
        const item = elemento('li', {}, linkAtual(tituloCompleto(secao), rotaSecao(secao.identificador),
            secao === ativa));
        destino.append(item);
        const proxima = secoes[indice + 1];
        if (proxima?.numero?.split('.').length === nivel + 1) {
            grupos[nivel] = elemento('ul');
            item.append(grupos[nivel]);
        }
    }

    return painelLateral('Sumário do projeto', lista, arquivos);
}

function indicesPaginacao(atual, total) {
    if (total <= 5) return Array.from({ length: total }, (_, indice) => indice);
    const fim = total - 2;
    const centro = Math.min(Math.max(atual, 1), fim - 2);
    const indices = [centro - 1, centro, centro + 1, fim, total - 1];
    return indices.flatMap((indice, posicao) =>
        posicao > 0 && indice - indices[posicao - 1] > 1 ? [null, indice] : [indice]);
}

function passoPaginacao(rotulo, destino, classe, seta) {
    const icone = elemento('span', { 'aria-hidden': 'true' }, seta);
    const conteudo = classe === 'paginacao-anterior' ? [icone, rotulo] : [rotulo, icone];
    const atributos = { class: 'paginacao-passo ' + classe };
    return destino
        ? elemento('a', { ...atributos, href: rotaSecao(destino.identificador),
            'aria-label': rotulo + ' · ' + tituloCompleto(destino) }, ...conteudo)
        : elemento('span', { ...atributos, 'aria-disabled': 'true' }, ...conteudo);
}

function itemPaginacao(indice, atual) {
    if (indice === null) return elemento('li', { class: 'paginacao-intervalo', 'aria-hidden': 'true' }, '…');
    const destino = secoes[indice];
    const numero = String(indice + 1);
    const titulo = tituloCompleto(destino);
    return elemento('li', {}, elemento('a', {
        href: rotaSecao(destino.identificador),
        'aria-label': 'Página ' + numero + ' · ' + titulo,
        title: titulo,
        ...(indice === atual ? { 'aria-current': 'page' } : {}),
    }, numero));
}

export function paginacaoDocumentacao(secao) {
    const atual = secoes.indexOf(secao);
    const indices = indicesPaginacao(atual, secoes.length);
    return elemento('nav', { class: 'paginacao', 'aria-label': 'Paginação da documentação' },
        passoPaginacao('Anterior', secoes[atual - 1], 'paginacao-anterior', '🠘'),
        elemento('ul', { class: 'paginacao-numeros' }, ...indices.map((indice) => itemPaginacao(indice, atual))),
        passoPaginacao('Próximo', secoes[atual + 1], 'paginacao-proximo', '➞'));
}
