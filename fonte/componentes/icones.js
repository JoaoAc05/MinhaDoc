const caminhos = {
    livro: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20 M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z',
    pesquisa: 'm21 21-4.35-4.35 M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z',
    ia: 'M9.937 15.5A2 2 0 0 0 8.5 14.063L2 12l6.5-2.063A2 2 0 0 0 9.937 8.5L12 2l2.063 6.5A2 2 0 0 0 15.5 9.937L22 12l-6.5 2.063a2 2 0 0 0-1.437 1.437L12 22Z',
    ferramentas: 'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-7 7a2.1 2.1 0 0 1-3-3l7-7a6 6 0 0 1 7.9-7.9Z',
    ajuda: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3 M12 17h.01',
    configuracao: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z M9 3h6l.7 2.5 2.5.7L21 9v6l-2.8 2.8-2.5.7L15 21H9l-.7-2.5-2.5-.7L3 15V9l2.8-2.8 2.5-.7Z',
    menu: 'M4 6h16 M4 12h16 M4 18h16',
    baixo: 'm6 9 6 6 6-6',
    mais: 'M12 5v14 M5 12h14',
    menos: 'M5 12h14',
    sumario: 'M3 5h18v14H3Z M9 5v14',
    apoio: 'M3 5h18v14H3Z M15 5v14',
    foco: 'M8 3H5a2 2 0 0 0-2 2v3 M16 3h3a2 2 0 0 1 2 2v3 M21 16v3a2 2 0 0 1-2 2h-3 M8 21H5a2 2 0 0 1-2-2v-3',
    importar: 'M12 3v12 m-5-5 5 5 5-5 M4 16v4h16v-4',
    exportar: 'M12 15V3 m-5 5 5-5 5 5 M4 16v4h16v-4',
    externo: 'M13 5h6v6 m0-6-9 9 M9 5H5v14h14v-4',
    alerta: 'M12 8v4 M12 16h.01 M10.3 4 2.3 18a2 2 0 0 0 1.7 3h16a2 2 0 0 0 1.7-3l-8-14a2 2 0 0 0-3.4 0Z',
    teste: 'M22 12h-4l-3 8-6-16-3 8H2',
};

export function icone(nome) {
    const ns = 'http://www.w3.org/2000/svg';
    const figura = document.createElementNS(ns, 'svg');
    const atributos = { class: 'icone', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
        'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true', focusable: 'false' };
    for (const [atributo, valor] of Object.entries(atributos)) figura.setAttribute(atributo, valor);
    const linha = document.createElementNS(ns, 'path');
    linha.setAttribute('d', caminhos[nome]);
    figura.append(linha);
    return figura;
}
