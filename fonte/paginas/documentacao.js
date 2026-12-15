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
    return editorTexto(valor, (texto) => { conteudos[identificador] = texto; }, secao.limiteTexto);
}

function mostrarExemploVisual({ arquivo, titulo, alternativa, legenda }) {
    return elemento('figure', { class: 'exemplo-visual' },
        elemento('figcaption', { class: 'texto-secundario' }, titulo),
        elemento('img', { src: import.meta.env.BASE_URL + 'recursos/' + arquivo, alt: alternativa, loading: 'lazy' }),
        elemento('p', { class: 'texto-secundario' }, 'Fonte: Desenvolvido pelo autor (2026).'),
        elemento('p', { class: 'texto-secundario' }, legenda));
}

function mostrarConteudo(secao, projeto, avaliador) {
    if (secao.identificador === 'identificacao') return mostrarIdentificacao(projeto.identificacao);
    if (secao.tipo === 'orientacao') {
        return secaoLeitura('Exemplo fictício · StockManager',
            elemento('p', { class: 'texto-exemplo-documentacao' }, secao.exemplo),
            ...(secao.exemploVisual ? [mostrarExemploVisual(secao.exemploVisual)] : []),
            elemento('p', { class: 'aviso' }, 'Confirme com o mentor a aplicabilidade e apresente o material para avaliação.'),
            ...(secao.identificador === 'referencias-bibliograficas'
                ? [elemento('p', {}, elemento('a', { href: '#/pesquisa-cientifica/citacoes-referencias' },
                    'Consulte como elaborar as referências bibliográficas'))] : []),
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
