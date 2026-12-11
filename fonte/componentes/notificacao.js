import { botao, elemento } from './elementos.js';

export function criarNotificacao() {
    const texto = elemento('p', { class: 'mensagem-notificacao' });
    const titulo = elemento('strong');
    const fechar = botao('Fechar', () => { painel.hidden = true; });
    const painel = elemento('aside', { class: 'notificacao', hidden: '', 'aria-label': 'Notificação' },
        elemento('div', {}, titulo, texto), fechar);

    function informar(mensagem, tipo = 'aviso') {
        painel.dataset.tipo = tipo;
        titulo.textContent = { aviso: 'Aviso', erro: 'Atenção', sucesso: 'Concluído' }[tipo];
        texto.setAttribute('role', tipo === 'erro' ? 'alert' : 'status');
        painel.hidden = false;
        texto.textContent = mensagem;
    }

    return { painel, informar };
}
