import { elemento } from '../componentes/elementos.js';
import { editorLista, editorTabela, editorTexto } from '../componentes/editores.js';
import { modalInformativo } from '../componentes/modal-informativo.js';
import { navegacaoSequencial, tituloCompleto } from '../componentes/navegacao.js';
import { reprodutorVideo } from '../componentes/reprodutor-video.js';
import { mostrarIdentificacao } from '../secoes/identificacao.js';
import { ferramentas, listaLinks } from './auxiliares.js';

function mostrarEditor(secao, conteudos) {
    const { identificador, tipo, colunas } = secao;
    const valor = conteudos[identificador];
    if (tipo === 'lista') return editorLista(valor);
    if (tipo === 'tabela') return editorTabela(valor, colunas);
    return editorTexto(valor, (texto) => { conteudos[identificador] = texto; });
}

export function atualizarEstadoSecao(pagina, conteudo) {
    const estado = pagina.querySelector('.estado-secao');
    if (!estado) return;
    const valores = typeof conteudo === 'string' ? [conteudo]
        : conteudo.flatMap((linha) => typeof linha === 'string' ? [linha] : Object.values(linha));
    estado.textContent = valores.some((valor) => valor.trim()) ? 'Não validado' : 'Seção vazia';
}

export function mostrarDocumentacao(secao, projeto) {
    const pagina = elemento('article', { class: 'documentacao' },
        elemento('p', { class: 'contexto-pagina' }, 'Projeto Interdisciplinar · Documentação'),
        elemento('h1', { tabindex: '-1' }, tituloCompleto(secao)));

    if (secao.identificador === 'identificacao') {
        pagina.append(elemento('p', { class: 'descricao' },
            'Preencha os dados da equipe e do trabalho antes de avançar pelas seções.'),
        mostrarIdentificacao(projeto.identificacao));
    } else {
        pagina.append(elemento('p', { class: 'descricao' }, secao.descricao));
        const { janela, abrir } = modalInformativo(secao);
        const video = reprodutorVideo(secao);
        pagina.append(elemento('div', { class: 'apoio' }, abrir, ...(video ? [video] : [])), janela);
        if (secao.tipo === 'orientacao') {
            pagina.append(elemento('section', { class: 'painel' },
                elemento('h2', {}, 'Exemplo fictício · StockManager'),
                elemento('p', {}, secao.exemplo),
                elemento('p', { class: 'aviso' }, 'Confirme com o mentor a aplicabilidade e apresente o material para avaliação.'),
                listaLinks(secao.ferramentas, ferramentas)));
        } else if (secao.tipo) {
            pagina.append(elemento('section', { class: 'painel', 'aria-labelledby': 'titulo-editor' },
                elemento('h2', { id: 'titulo-editor' }, 'Editor da seção'),
                mostrarEditor(secao, projeto.conteudos),
                elemento('p', { class: 'estado-secao texto-secundario' }),
                elemento('div', { class: 'validacao' },
                    elemento('button', { type: 'button', disabled: '' }, 'Validar'),
                    elemento('p', {}, 'Avaliação por IA prevista para a versão 0.3.'))));
            atualizarEstadoSecao(pagina, projeto.conteudos[secao.identificador]);
        }
    }

    pagina.append(navegacaoSequencial(secao));
    return pagina;
}
