import { secoes } from '../secoes/indice.js';
import { paginas } from '../paginas/auxiliares.js';
import { rotaSecao } from '../rotas.js';
import { botao, elemento } from './elementos.js';
import { linkAtual } from './navegacao-local.js';
import { icone } from './icones.js';

export function tituloCompleto({ numero, titulo }) {
    return numero ? numero + ' ' + titulo : titulo;
}

export function cabecalho(rota) {
    const icones = ['livro', 'pesquisa', 'ia', 'ferramentas', 'ajuda'];
    const links = [
        linkAtual('Documentação', rotaSecao('identificacao'), Boolean(rota.secao)),
        ...paginas.map(({ id, titulo }) => linkAtual(titulo, '#/' + id, (rota.grupo ?? rota.pagina)?.id === id)),
    ];
    links.forEach((link, indice) => link.prepend(icone(icones[indice])));
    links.push(
        elemento('a', { href: '#/configuracao', 'aria-label': 'Configuração', title: 'Configuração',
            class: 'icone-configuracao', ...(rota.configuracao ? { 'aria-current': 'page' } : {}) },
        icone('configuracao')));
    const menu = elemento('nav', { id: 'menu-principal', class: 'navegacao-superior', 'aria-label': 'Navegação principal' }, ...links);
    const alternar = botao('Menu', () => definirMenu(!cabecalho.hasAttribute('data-menu-aberto')), {
        class: 'alternar-navegacao com-icone', 'aria-expanded': 'false', 'aria-controls': menu.id,
    });
    alternar.prepend(icone('menu'));
    const cabecalho = elemento('header', { class: 'cabecalho' },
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
            alternar, menu));
    function definirMenu(aberto) {
        cabecalho.toggleAttribute('data-menu-aberto', aberto);
        alternar.setAttribute('aria-expanded', String(aberto));
    }
    cabecalho.addEventListener('keydown', (evento) => {
        if (evento.key !== 'Escape' || !cabecalho.hasAttribute('data-menu-aberto')) return;
        definirMenu(false);
        alternar.focus();
    });
    menu.addEventListener('click', (evento) => {
        if (!evento.target.closest('a') || !cabecalho.hasAttribute('data-menu-aberto')) return;
        definirMenu(false);
        alternar.focus();
    });
    return cabecalho;
}

export function painelLateral(titulo, lista, ...complementos) {
    return elemento('aside', { class: 'lateral' },
        elemento('nav', { 'aria-label': titulo }, elemento('h2', {}, titulo), lista), ...complementos);
}

export function menuLateral(ativa, arquivos, conteudos, capitulos) {
    const grupos = Array.from({ length: 3 }, () => null);
    const lista = elemento('ul', { class: 'sumario' });
    for (const [indice, secao] of secoes.entries()) {
        const nivel = secao.numero?.split('.').length ?? 1;
        const destino = grupos[nivel - 1] ?? lista;
        const link = linkAtual(tituloCompleto(secao), rotaSecao(secao.identificador), secao === ativa);
        if (secao.tipo && secao.tipo !== 'orientacao') {
            link.append(elemento('span', { class: 'indicador-preenchimento', 'data-secao': secao.identificador }));
        }
        const linha = elemento('div', { class: 'linha-sumario' }, link);
        const item = elemento('li', {}, linha);
        destino.append(item);
        const proxima = secoes[indice + 1];
        if (proxima?.numero?.split('.').length === nivel + 1) {
            const id = secao.identificador;
            const filhos = elemento('ul', { id: 'capitulo-' + id });
            grupos[nivel] = filhos;
            item.append(filhos);
            const alternar = botao('', () => {
                capitulos.set(id, filhos.hidden);
                atualizar(filhos.hidden);
            }, { class: 'alternar-capitulo botao-terciario', 'aria-controls': filhos.id });
            alternar.append(icone('baixo'));
            linha.prepend(alternar);
            const ancestral = Boolean(secao.numero && ativa.numero?.startsWith(secao.numero + '.'));
            function atualizar(aberto) {
                filhos.hidden = !aberto;
                alternar.setAttribute('aria-expanded', String(aberto));
                alternar.setAttribute('aria-label', (aberto ? 'Recolher ' : 'Expandir ') + secao.titulo);
                alternar.title = alternar.getAttribute('aria-label');
            }
            atualizar(ancestral || (capitulos.get(id) ?? true));
        }
    }

    atualizarPreenchimento(lista, conteudos);
    return painelLateral('Sumário do projeto', lista, arquivos);
}

export function atualizarPreenchimento(raiz, conteudos) {
    for (const indicador of raiz.querySelectorAll('.indicador-preenchimento')) {
        const conteudo = conteudos[indicador.dataset.secao];
        const valores = Array.isArray(conteudo)
            ? conteudo.flatMap((item) => typeof item === 'string' ? item : Object.values(item)) : [conteudo];
        const preenchido = valores.some((item) => item?.trim());
        const rotulo = preenchido ? 'Com conteúdo' : 'Sem conteúdo';
        if (indicador.title === rotulo) continue;
        indicador.dataset.preenchido = String(preenchido);
        indicador.title = rotulo;
        indicador.replaceChildren(elemento('span', { class: 'somente-leitor' }, ' · ' + rotulo));
    }
}

function indicesPaginacao(atual, total) {
    const ultimo = total - 1;
    const cinco = (inicio) => Array.from({ length: 5 }, (_, indice) => inicio + indice);
    if (total <= 7) return Array.from({ length: total }, (_, indice) => indice);
    const indices = atual < 4 ? [...cinco(0), ultimo]
        : atual > ultimo - 4 ? [0, ...cinco(ultimo - 4)]
            : [0, atual - 1, atual, atual + 1, ultimo];
    return indices.flatMap((indice, posicao) =>
        posicao > 0 && indice - indices[posicao - 1] > 1 ? [null, indice] : [indice]);
}

function passoPaginacao(rotulo, destino, classe, seta) {
    const icone = elemento('span', { 'aria-hidden': 'true' }, seta);
    const atributos = { class: 'paginacao-passo ' + classe };
    return destino
        ? elemento('a', { ...atributos, href: rotaSecao(destino.identificador),
            'aria-label': rotulo + ' · ' + tituloCompleto(destino), title: rotulo }, icone)
        : elemento('span', { ...atributos, 'aria-disabled': 'true', 'aria-label': rotulo }, icone);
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
        passoPaginacao('Anterior', secoes[atual - 1], 'paginacao-anterior', '‹'),
        elemento('ul', { class: 'paginacao-numeros' }, ...indices.map((indice) => itemPaginacao(indice, atual))),
        passoPaginacao('Próximo', secoes[atual + 1], 'paginacao-proximo', '›'));
}
