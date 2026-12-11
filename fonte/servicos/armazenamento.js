import { criarProjeto } from '../estado/projeto.js';
import { escreverProjeto, lerProjeto } from './formato-projeto.js';

export const CHAVE_PROJETO = 'minhadoc.projeto';

export const MENSAGENS = {
    vazio: 'O projeto será salvo neste navegador ao editar.',
    restaurado: 'Projeto recuperado deste navegador.',
    salvo: 'Projeto salvo neste navegador.',
    indisponivel: 'Não foi possível salvar ou acessar os dados locais. Exporte um backup antes de fechar a página.',
    invalido: 'O projeto local não pôde ser lido e foi preservado. Importe um backup compatível para substituí-lo.',
    conflito: 'O projeto mudou em outra aba. Exporte suas alterações antes de recarregar ou substituir o projeto.',
};

export function armazenamentoProjeto(obterArmazenamento = () => window.localStorage) {
    let leituraAnterior = null;
    let estado = 'vazio';

    function carregar() {
        const vazio = criarProjeto();
        try {
            leituraAnterior = obterArmazenamento().getItem(CHAVE_PROJETO);
        } catch {
            estado = 'indisponivel';
            return vazio;
        }
        if (leituraAnterior === null) return vazio;
        try {
            const projeto = lerProjeto(leituraAnterior);
            estado = 'restaurado';
            return projeto;
        } catch {
            estado = 'invalido';
            return vazio;
        }
    }

    function salvar(projeto, { substituir = false } = {}) {
        if (estado === 'invalido' && !substituir) return estado;
        try {
            const armazenamento = obterArmazenamento();
            if (!substituir && armazenamento.getItem(CHAVE_PROJETO) !== leituraAnterior) {
                estado = 'conflito';
                return estado;
            }
            const conteudo = escreverProjeto(projeto);
            armazenamento.setItem(CHAVE_PROJETO, conteudo);
            leituraAnterior = conteudo;
            estado = 'salvo';
        } catch {
            if (estado !== 'invalido') estado = 'indisponivel';
        }
        return estado;
    }

    function verificarAlteracao(conteudo) {
        if (conteudo !== leituraAnterior && estado !== 'invalido') estado = 'conflito';
        return estado;
    }

    function limpar() {
        obterArmazenamento().removeItem(CHAVE_PROJETO);
        leituraAnterior = null;
        estado = 'vazio';
        return criarProjeto();
    }

    return { carregar, salvar, limpar, verificarAlteracao, obterEstado: () => estado };
}
