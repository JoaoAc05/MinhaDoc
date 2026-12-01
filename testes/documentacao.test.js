import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { iniciarAplicacao } from '../fonte/principal.js';
import { resolverRota, rotaSecao } from '../fonte/rotas.js';
import { topicos } from '../fonte/secoes/indice.js';
import { contarTexto } from '../fonte/componentes/editores.js';
import { enderecoVideo } from '../fonte/componentes/reprodutor-video.js';

const ORDEM_OFICIAL = [
    'resumo', 'palavras-chave', 'introducao', 'justificativa', 'objetivos', 'objetivo-geral',
    'objetivos-especificos', 'revisao-literatura', 'topicos-envolvidos', 'comparativo-tecnologias',
    'materiais-metodos', 'coleta-requisitos', 'requisitos', 'requisitos-funcionais',
    'requisitos-nao-funcionais', 'metodologia', 'casos-de-uso', 'der', 'arquitetura-software',
    'resultados-discussao', 'perspectivas-futuras', 'consideracoes-finais', 'referencias-bibliograficas',
];

function preencher(controle, valor) {
    controle.value = valor;
    controle.dispatchEvent(new Event('input', { bubbles: true }));
}

describe('Documentação', () => {
    let encerrar;
    const principal = () => document.querySelector('main');
    const mudarPara = (destino) => mudarFragmento(rotaSecao(destino));

    function mudarFragmento(fragmento) {
        history.replaceState(null, '', fragmento);
        window.dispatchEvent(new Event('hashchange'));
    }

    beforeEach(() => {
        vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
        localStorage.clear();
        history.replaceState(null, '', '/');
        document.body.replaceChildren(document.createElement('div'));
        encerrar = iniciarAplicacao(document.body.firstElementChild);
    });

    afterEach(() => {
        encerrar();
        vi.restoreAllMocks();
    });

    it('mantém a ordem, a numeração e as modalidades oficiais', () => {
        const links = [...document.querySelectorAll('.sumario a')];
        expect(links.map((link) => link.getAttribute('href'))).toEqual(
            ['identificacao', 'orientacoes-gerais', ...ORDEM_OFICIAL].map(rotaSecao));
        expect(topicos.map(({ numero }) => numero)).toEqual([
            '', '', '1', '1.1', '1.2', '1.2.1', '1.2.2', '2', '2.1', '2.2',
            '3', '3.1', '3.2', '3.2.1', '3.2.2', '3.3', '3.4', '3.5', '3.6', '4', '5', '6', '',
        ]);
        expect(topicos.filter(({ tipo }) => tipo === 'texto')).toHaveLength(14);
        expect(topicos.filter(({ tipo }) => tipo === 'lista').map(({ identificador }) => identificador))
            .toEqual(['palavras-chave', 'objetivos-especificos']);
        expect(topicos.filter(({ tipo }) => tipo === 'tabela').map(({ identificador }) => identificador))
            .toEqual(['comparativo-tecnologias', 'requisitos-funcionais', 'requisitos-nao-funcionais']);
        expect(topicos.filter(({ tipo }) => tipo === 'orientacao')).toHaveLength(4);
        expect(topicos.filter(({ video }) => video)).toHaveLength(8);
        for (const secao of topicos) {
            mudarPara(secao.identificador);
            expect(principal().querySelectorAll('article')).toHaveLength(1);
            expect(principal().querySelector('dialog p').textContent).toBe(secao.orientacao);
            expect(principal().querySelector('iframe')).toBeNull();
            if (secao.tipo === 'orientacao') {
                expect(principal().querySelector('textarea, input, table, button:disabled')).toBeNull();
            }
            if (secao.tipo === 'texto') {
                expect(principal().querySelector('textarea')).not.toBeNull();
            }
        }
    });

    it('restaura texto da sessão, atualiza a contagem e mantém conteúdo como dado', () => {
        mudarPara('objetivos');
        const texto = '<script>window.alert(1)</script> Estoque';
        preencher(principal().querySelector('textarea'), texto);
        expect(principal().querySelector('.contador').textContent).toContain('2 palavras');
        expect(principal().querySelector('script')).toBeNull();
        expect(principal().querySelector('.validacao button').disabled).toBe(true);
        expect(principal().querySelector('.sequencia a:last-child').hash).toBe(rotaSecao('objetivo-geral'));
        mudarPara('requisitos');
        expect(principal().querySelector('textarea').value).toBe('');
        mudarPara('objetivos');
        expect(principal().querySelector('textarea').value).toBe(texto);
    });

    it('adiciona, preserva e remove itens de lista e linhas de tabela', () => {
        for (const [id, rotulo] of [['palavras-chave', 'item'], ['requisitos-funcionais', 'linha']]) {
            mudarPara(id);
            const adicionar = () => principal().querySelector('.linhas-editor > button');
            adicionar().click();
            adicionar().click();
            preencher(principal().querySelector('.linhas-editor input'), 'registro');
            mudarPara('resumo');
            mudarPara(id);
            expect(principal().querySelector('.linhas-editor input').value).toBe('registro');
            principal().querySelector('[aria-label="Remover ' + rotulo + ' 1"]').click();
            expect(principal().querySelector('.linhas-editor input').value).toBe('');
            principal().querySelector('[aria-label="Remover ' + rotulo + ' 1"]').click();
            expect(principal().querySelector('.linhas-editor input')).toBeNull();
            expect(document.activeElement).toBe(adicionar());
        }
    });

    it('preserva identificação durante a navegação e restaura em uma nova sessão', () => {
        const titulo = () => principal().querySelector('label input');
        preencher(titulo(), 'Estoque');
        principal().querySelector('fieldset button').click();
        preencher(principal().querySelector('fieldset input'), 'Ana');
        mudarPara('introducao');
        mudarPara('identificacao');
        expect(titulo().value).toBe('Estoque');
        expect(principal().querySelector('fieldset input').value).toBe('Ana');
        encerrar();
        encerrar = iniciarAplicacao(document.body.firstElementChild);
        expect(titulo().value).toBe('Estoque');
        expect(principal().querySelector('fieldset input').value).toBe('Ana');
    });

    it('organiza pesquisa em cinco páginas, com rotas diretas e links seguros', () => {
        const buscar = vi.spyOn(window, 'fetch');
        const rotas = ['visao-geral', 'onde-pesquisar', 'planejamento', 'citacoes-referencias', 'integridade-academica']
            .map((id) => '#/pesquisa-cientifica/' + id);
        const titulos = ['Visão geral', 'Onde pesquisar', 'Planejando sua pesquisa',
            'Citações e referências bibliográficas', 'Integridade acadêmica'];
        mudarFragmento('#/pesquisa-cientifica');
        expect(principal().querySelector('h1').textContent).toBe(titulos[0]);
        expect([...document.querySelectorAll('.lateral a')].map(({ hash }) => hash)).toEqual(rotas);
        for (const [indice, rota] of rotas.entries()) {
            mudarFragmento(rota);
            expect(principal().querySelectorAll('article')).toHaveLength(1);
            expect(principal().querySelector('h1').textContent).toBe(titulos[indice]);
            expect(document.querySelector('.lateral a[aria-current="page"]').hash).toBe(rota);
            expect(document.activeElement).toBe(principal().querySelector('h1'));
            expect(principal().querySelector('iframe, input, textarea, button')).toBeNull();
        }
        expect(principal().querySelector('a').hash).toBe('#/inteligencia-artificial');
        mudarFragmento(rotas[1]);
        const externos = [...principal().querySelectorAll('a')];
        expect(externos.map(({ href }) => href)).toEqual([
            'https://scholar.google.com.br/', 'https://www.scielo.br/', 'https://www.periodicos.capes.gov.br/',
        ]);
        expect(externos.every((link) => link.target === '_blank'
            && link.relList.contains('noopener') && link.relList.contains('noreferrer'))).toBe(true);
        expect(buscar).not.toHaveBeenCalled();
    });

    it('mantém as demais páginas auxiliares e os controles de portabilidade na documentação', () => {
        expect(document.querySelectorAll('.portabilidade button:not(:disabled)')).toHaveLength(2);
        for (const id of ['ferramentas', 'perguntas-frequentes']) {
            mudarFragmento('#/' + id);
            expect(principal().querySelector('h1').textContent).toBe(resolverRota('#/' + id).pagina.titulo);
        }
        expect(resolverRota('#/desconhecida').secao.identificador).toBe('identificacao');
    });
});

it('conta caracteres como pontos de código e palavras separadas por espaço', () => {
    expect(contarTexto('a\n😄')).toEqual({ palavras: 2, caracteres: 3 });
    expect(contarTexto('')).toEqual({ palavras: 0, caracteres: 0 });
});

it('gera endereço de vídeo apenas com identificadores válidos e no domínio permitido', () => {
    expect(enderecoVideo('abc-ABC_012')).toBe('https://www.youtube-nocookie.com/embed/abc-ABC_012');
    for (const valor of [null, 'https://outro.test', '../abc12345', 'abc-ABC_012\n']) {
        expect(enderecoVideo(valor)).toBeNull();
    }
});
