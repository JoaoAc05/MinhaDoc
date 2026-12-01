import { elemento } from '../componentes/elementos.js';
import { categoriasFaq } from '../conteudos/perguntas-frequentes.js';
import { listaLeitura, paragrafo, secaoLeitura, tabelaLeitura } from './conteudo-leitura.js';

const renderizadores = {
    paragrafo: ({ texto }) => paragrafo(texto),
    lista: ({ itens }) => listaLeitura(itens),
    tabela: ({ titulo, colunas, linhas }) => tabelaLeitura(titulo, colunas, linhas),
};

function mostrarPergunta({ id, titulo, resposta }) {
    return elemento('details', { id: 'faq-' + id },
        elemento('summary', {}, titulo),
        elemento('div', { class: 'resposta-faq' }, ...resposta.map((bloco) => renderizadores[bloco.tipo](bloco))));
}

export const perguntasFrequentes = {
    id: 'perguntas-frequentes',
    titulo: 'Perguntas frequentes',
    descricao: 'Respostas sobre o MinhaDoc e a elaboração da documentação dos Projetos Interdisciplinares.',
    mostrar: () => categoriasFaq.map(({ titulo, perguntas }) =>
        secaoLeitura(titulo, ...perguntas.map(mostrarPergunta))),
};
