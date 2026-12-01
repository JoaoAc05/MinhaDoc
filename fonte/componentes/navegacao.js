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

export function navegacaoSequencial(secao) {
    const indice = secoes.indexOf(secao);
    const anterior = secoes[indice - 1];
    const proxima = secoes[indice + 1];
    const navegar = (rotulo, destino) => elemento('a', { href: rotaSecao(destino.identificador) },
        elemento('span', {}, rotulo), tituloCompleto(destino));
    return elemento('nav', { class: 'sequencia', 'aria-label': 'Seções vizinhas' },
        ...(anterior ? [navegar('Anterior', anterior)] : []),
        ...(proxima ? [navegar('Próxima', proxima)] : []));
}
