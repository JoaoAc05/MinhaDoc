import { elemento } from '../componentes/elementos.js';
import { visaoGeral } from '../conteudos/pesquisa-cientifica/visao-geral.js';
import { ondePesquisar } from '../conteudos/pesquisa-cientifica/onde-pesquisar.js';
import { planejamento } from '../conteudos/pesquisa-cientifica/planejamento.js';
import { citacoesReferencias } from '../conteudos/pesquisa-cientifica/citacoes-referencias.js';
import { integridadeAcademica } from '../conteudos/pesquisa-cientifica/integridade-academica.js';

export const ID_PESQUISA = 'pesquisa-cientifica';
export const rotaPesquisa = (id) => '#/' + ID_PESQUISA + (id ? '/' + id : '');

const seguintes = [ondePesquisar, planejamento, citacoesReferencias, integridadeAcademica];
export const pesquisaCientifica = {
    id: ID_PESQUISA,
    titulo: 'Pesquisa científica',
    rota: rotaPesquisa,
    paginas: [{
        ...visaoGeral,
        mostrar: () => [...visaoGeral.mostrar(),
            elemento('nav',
                //{ class: 'painel secao-leitura links-pesquisa', 'aria-label': 'Continue a leitura' },
                //elemento('h2', {}, 'Continue a leitura'),
                //listaNavegacao(seguintes, rotaPesquisa)
            )],
    }, ...seguintes],
};
