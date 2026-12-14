import { expect, it, vi } from 'vitest';
import { iniciarAplicacao } from '../fonte/principal.js';

it('abre as cinco páginas informativas com menu e foco, sem carregar integrações', () => {
    const raiz = document.createElement('div');
    document.body.replaceChildren(raiz);
    const scroll = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    const buscar = vi.spyOn(window, 'fetch');
    const prefixo = '#/inteligencia-artificial';
    history.replaceState(null, '', prefixo);
    const encerrar = iniciarAplicacao(raiz);
    const paginas = [
        ['', 'Visão geral', 'Aprenda com a IA'],
        ['/aprendizagem', 'IA como apoio à aprendizagem', 'StockManager'],
        ['/limitacoes-cuidados', 'Limitações e cuidados', 'Atenção: seu projeto poderá ser reprovado'],
        ['/prompts', 'Como elaborar bons prompts', 'Pergunta direcionada à aprendizagem'],
        ['/documentacao', 'IA na documentação', 'Você aprimora.'],
    ];
    try {
        const principais = () => raiz.querySelector('main');
        expect(principais().querySelector('h1').textContent).toBe('Visão geral');
        expect([...raiz.querySelectorAll('.lateral a')].map((no) => [no.hash, no.textContent]))
            .toEqual(paginas.map(([caminho, titulo]) => [prefixo + caminho, titulo]));
        expect(principais().textContent).not.toMatch(/Desenvolva com a IA|Aprimore sua documentação/);
        for (const [caminho, titulo, trecho] of paginas) {
            history.replaceState(null, '', prefixo + caminho);
            window.dispatchEvent(new Event('hashchange'));
            expect(principais().querySelectorAll('article')).toHaveLength(1);
            expect(principais().querySelector('h1').textContent).toBe(titulo);
            expect(principais().textContent).toContain(trecho);
            expect(raiz.querySelector('.lateral [aria-current="page"]').hash).toBe(prefixo + caminho);
            expect(document.activeElement).toBe(principais().querySelector('h1'));
            expect(principais().querySelector('button, form, input, [download]')).toBeNull();
            const video = principais().querySelector('iframe');
            if (caminho) expect(video).toBeNull();
            else expect(video?.src).toBe('https://www.youtube-nocookie.com/embed/npzxmDLJhoU');
        }
        expect([...principais().querySelectorAll('a')].map(({ hash }) => hash))
            .toEqual(['#/documentacao/identificacao']);
        expect(buscar).not.toHaveBeenCalled();
    } finally {
        encerrar();
        buscar.mockRestore();
        scroll.mockRestore();
        history.replaceState(null, '', '/');
        raiz.remove();
    }
});
