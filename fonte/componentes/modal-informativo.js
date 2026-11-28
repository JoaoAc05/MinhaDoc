import { botao, elemento } from './elementos.js';

export function modalInformativo(secao) {
    const exemplo = secao.exemplo
        ? [elemento('h3', {}, 'Exemplo fictício · StockManager'), elemento('p', {}, secao.exemplo)]
        : [];
    const fechar = botao('Fechar', () => janela.close(), { autofocus: '' });
    const janela = elemento('dialog', { 'aria-labelledby': 'titulo-modal' },
        elemento('h2', { id: 'titulo-modal' }, 'Orientações de escrita'),
        elemento('p', {}, secao.orientacao), ...exemplo, fechar);
    const abrir = botao('Ver orientações', () => janela.showModal());
    janela.addEventListener('close', () => abrir.focus());
    return { abrir, janela };
}
