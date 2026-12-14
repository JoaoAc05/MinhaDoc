import { expect, it, vi } from 'vitest';
import { perguntasFrequentes } from '../fonte/paginas/perguntas-frequentes.js';

it('apresenta as 20 perguntas em quatro categorias e mantém as respostas estruturadas', () => {
    const requisitar = vi.spyOn(window, 'fetch');
    try {
        const [, ...categorias] = perguntasFrequentes.mostrar();
        const perguntas = categorias.flatMap((categoria) => [...categoria.querySelectorAll('details')]);
        expect(categorias.map((categoria) => categoria.querySelector('h2').textContent)).toEqual([
            'Uso do MinhaDoc', 'Elaboração dos conteúdos', 'Pesquisa científica e fundamentação', 'Formatação e organização',
        ]);
        expect(categorias.map((categoria) => categoria.querySelectorAll('summary').length)).toEqual([6, 7, 4, 3]);
        expect(new Set(perguntas.map(({ id }) => id)).size).toBe(20);
        const titulos = perguntas.map((pergunta) => pergunta.querySelector('summary').textContent);
        expect(new Set(titulos).size).toBe(20);
        expect(titulos.join(' ')).not.toMatch(/sumário/i);
        expect(perguntas.every((pergunta) => !pergunta.open)).toBe(true);

        const escrita = perguntas.find(({ id }) => id === 'faq-escrita');
        expect(escrita.querySelectorAll('tbody tr')).toHaveLength(3);
        const visuais = perguntas.find(({ id }) => id === 'faq-elementos-visuais');
        expect(visuais.querySelectorAll('tbody tr')).toHaveLength(4);
        expect(visuais.textContent).toContain('ChatGPT (2026)');
        const revisao = perguntas.find(({ id }) => id === 'faq-revisao');
        expect(revisao.querySelectorAll('li')).toHaveLength(9);
        expect(revisao.textContent).toContain('Atualização do sumário');
        expect(requisitar).not.toHaveBeenCalled();
    } finally {
        requisitar.mockRestore();
    }
});

it('busca nas respostas sem distinguir acentos e oculta categorias sem correspondências', () => {
    const [busca, ...categorias] = perguntasFrequentes.mostrar();
    const campo = busca.querySelector('input');
    function pesquisar(texto) {
        campo.value = texto;
        campo.dispatchEvent(new Event('input'));
    }
    pesquisar('ATUALIZACAO DO SUMARIO');
    expect(categorias.some((categoria) => categoria.hidden)).toBe(true);
    expect(categorias.flatMap((categoria) => [...categoria.querySelectorAll('details:not([hidden])')])
        .map(({ id }) => id)).toContain('faq-revisao');
    pesquisar('sem-correspondencia');
    expect(categorias.every((categoria) => categoria.hidden)).toBe(true);
    expect(busca.querySelector('[role="status"]').textContent).toBe('Nenhuma pergunta encontrada.');
    pesquisar('');
    expect(categorias.every((categoria) => !categoria.hidden)).toBe(true);
});
