import { elemento } from '../componentes/elementos.js';
import { editorLista, editorTabela, editorTexto } from '../componentes/editores.js';
import { apoioDocumentacao } from '../componentes/apoio-documentacao.js';
import { paginacaoDocumentacao, tituloCompleto } from '../componentes/navegacao.js';
import { mostrarIdentificacao } from '../secoes/identificacao.js';
import { ferramentas, listaLinks } from './auxiliares.js';
import { listaLeitura, secaoLeitura } from './conteudo-leitura.js';

function mostrarEditor(secao, conteudos) {
    const { identificador, tipo, colunas } = secao;
    const valor = conteudos[identificador];
    if (tipo === 'lista') return editorLista(valor);
    if (tipo === 'tabela') return editorTabela(valor, colunas);
    return editorTexto(valor, (texto) => { conteudos[identificador] = texto; });
}

function mostrarConteudo(secao, projeto, avaliador) {
    if (secao.identificador === 'identificacao') return mostrarIdentificacao(projeto.identificacao);
    if (secao.tipo === 'orientacao') {
        return secaoLeitura('Exemplo fictício · StockManager',
            elemento('p', {}, secao.exemplo),
            elemento('p', { class: 'aviso' }, 'Confirme com o mentor a aplicabilidade e apresente o material para avaliação.'),
            listaLinks(secao.ferramentas, ferramentas));
    }
    if (secao.tipo) {
        return elemento('section', { class: 'painel', 'aria-labelledby': 'titulo-editor' },
            elemento('h2', { id: 'titulo-editor' }, 'Editor da seção'),
            mostrarEditor(secao, projeto.conteudos), avaliador.montar(secao));
    }
    return secaoLeitura('Como organizar a documentação', listaLeitura(secao.passos, true));
}

export function mostrarDocumentacao(secao, projeto, avaliador) {
    return elemento('article', { class: 'documentacao' },
        elemento('header', { class: 'abertura-documentacao' },
            elemento('p', { class: 'contexto-pagina' }, 'Projeto Interdisciplinar · Documentação'),
            elemento('h1', { tabindex: '-1' }, tituloCompleto(secao)),
            elemento('p', { class: 'descricao' }, secao.descricao
                ?? 'Preencha os dados da equipe e do trabalho antes de avançar pelas seções.')),
        apoioDocumentacao(secao),
        elemento('div', { class: 'conteudo-documentacao' }, mostrarConteudo(secao, projeto, avaliador)),
        paginacaoDocumentacao(secao));
}
