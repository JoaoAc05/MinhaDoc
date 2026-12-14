import { elemento } from '../componentes/elementos.js';
import { icone } from '../componentes/icones.js';
import { categoriasFaq } from '../conteudos/perguntas-frequentes.js';
import { listaLeitura, paragrafo, secaoLeitura, tabelaLeitura } from './conteudo-leitura.js';

const renderizadores = {
    paragrafo: ({ texto }) => paragrafo(texto),
    lista: ({ itens }) => listaLeitura(itens),
    tabela: ({ titulo, colunas, linhas }) => tabelaLeitura(titulo, colunas, linhas),
};

function mostrarPergunta({ id, titulo, resposta }) {
    return elemento('details', { id: 'faq-' + id, class: 'pergunta-faq' },
        elemento('summary', { class: 'resumo-expansivel' }, icone('baixo'), titulo),
        elemento('div', { class: 'resposta-faq' }, ...resposta.map((bloco) => renderizadores[bloco.tipo](bloco))));
}

const normalizar = (texto) => texto.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('pt-BR');

function mostrarFaq() {
    const busca = elemento('input', { type: 'search', id: 'busca-faq', placeholder: 'Digite uma palavra ou expressão' });
    const estado = elemento('p', { class: 'texto-secundario', role: 'status' });
    const categorias = categoriasFaq.map(({ titulo, perguntas }) =>
        secaoLeitura(titulo, ...perguntas.map(mostrarPergunta)));
    const indice = categorias.map((categoria) => [...categoria.querySelectorAll('details')]
        .map((pergunta) => ({ pergunta, texto: normalizar([...pergunta.children].map((no) => no.textContent).join(' ')) })));
    busca.addEventListener('input', () => {
        const termos = normalizar(busca.value).trim().split(/\s+/).filter(Boolean);
        let total = 0;
        indice.forEach((itens, posicao) => {
            let encontrados = 0;
            for (const { pergunta, texto } of itens) {
                pergunta.hidden = !termos.every((termo) => texto.includes(termo));
                if (!pergunta.hidden) encontrados++;
            }
            categorias[posicao].hidden = encontrados === 0;
            total += encontrados;
        });
        estado.textContent = termos.length ? (total ? total + (total === 1 ? ' pergunta encontrada.' : ' perguntas encontradas.')
            : 'Nenhuma pergunta encontrada.') : '';
    });
    return [elemento('div', { class: 'painel pesquisa-faq' },
        elemento('label', { for: busca.id }, 'Buscar perguntas e respostas'), busca, estado), ...categorias];
}

export const perguntasFrequentes = {
    id: 'perguntas-frequentes',
    titulo: 'Perguntas frequentes',
    descricao: 'Respostas sobre o MinhaDoc e a elaboração da documentação dos Projetos Interdisciplinares.',
    mostrar: mostrarFaq,
};
