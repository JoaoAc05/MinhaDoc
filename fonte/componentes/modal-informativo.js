import { botao, elemento } from './elementos.js';

export function modalInformativo(secao) {
    const exemplo = secao.exemplo
        ? [elemento('h3', {}, 'Exemplo fictício · StockManager'), elemento('p', { class: 'texto-exemplo-documentacao' }, secao.exemplo)]
        : [];
    const fechar = botao('Fechar', () => janela.close(), { autofocus: '' });
    const janela = elemento('dialog', { 'aria-labelledby': 'titulo-modal' },
        elemento('h2', { id: 'titulo-modal' }, 'Orientações da seção'),
        elemento('p', {}, secao.orientacao),
        ...(secao.orientacoesComplementares ?? []).map((texto) => elemento('p', {}, texto)),
        ...exemplo, fechar);
    const abrir = botao('Ver orientações completas', () => janela.showModal());
    janela.addEventListener('close', () => abrir.focus());
    return { abrir, janela };
}
