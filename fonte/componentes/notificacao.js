import { elemento } from './elementos.js';

const DURACAO_NOTIFICACAO = 5000;

export function criarNotificacao() {
    const texto = elemento('p', { class: 'mensagem-notificacao' });
    const titulo = elemento('strong');
    const painel = elemento('aside', { class: 'notificacao', hidden: '', 'aria-label': 'Notificação' },
        titulo, texto);
    let prazo;

    function ocultar() {
        window.clearTimeout(prazo);
        painel.hidden = true;
    }

    function informar(mensagem, tipo = 'aviso') {
        window.clearTimeout(prazo);
        painel.dataset.tipo = tipo;
        titulo.textContent = { aviso: 'Aviso', erro: 'Atenção', sucesso: 'Concluído' }[tipo];
        texto.setAttribute('role', tipo === 'erro' ? 'alert' : 'status');
        painel.hidden = false;
        texto.textContent = mensagem;
        prazo = window.setTimeout(ocultar, DURACAO_NOTIFICACAO);
    }

    return { painel, informar, ocultar };
}
