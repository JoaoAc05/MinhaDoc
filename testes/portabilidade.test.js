import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { iniciarAplicacao } from '../fonte/principal.js';
import { criarProjeto } from '../fonte/estado/projeto.js';
import { LIMITE_ARQUIVO, LIMITE_LINHAS, LIMITE_TEXTO } from '../fonte/estado/limites.js';
import { armazenamentoProjeto, CHAVE_PROJETO } from '../fonte/servicos/armazenamento.js';
import { importarProjeto, exportarProjeto } from '../fonte/servicos/arquivos-projeto.js';
import { lerProjeto, escreverProjeto } from '../fonte/servicos/formato-projeto.js';

function prepararProjeto(titulo = 'Estoque') {
    const projeto = criarProjeto();
    projeto.identificacao.titulo = titulo;
    projeto.identificacao.mentor = 'Mentoria';
    projeto.identificacao.integrantes.push('Ana');
    projeto.conteudos.resumo = 'Texto <script> como dado';
    projeto.conteudos['palavras-chave'].push('estoque');
    projeto.conteudos['requisitos-funcionais'].push({ codigo: 'RF01', descricao: 'Registrar saída' });
    return projeto;
}

describe('Formato versionado', () => {
    it('preserva identificação, textos, listas e tabelas no percurso de ida e volta', async () => {
        const projeto = prepararProjeto();
        const texto = escreverProjeto(projeto);
        const dados = JSON.parse(texto);
        expect(dados.versaoEstrutura).toBe(3);
        expect(dados.versaoModelo).toBe('2026');
        expect(dados.projeto.orientador).toBe('Mentoria');
        expect(dados.secoes.der).toBeUndefined();
        expect(await importarProjeto({ size: texto.length, text: async () => texto })).toEqual(projeto);
    });

    it('migra o comparativo salvo como tabela para texto sem perder as evidências', () => {
        const dados = JSON.parse(escreverProjeto(prepararProjeto()));
        dados.versaoEstrutura = 2;
        dados.secoes['comparativo-tecnologias'].conteudo = [
            { tecnologia: 'PostgreSQL', criterio: 'Transações', evidencia: 'Documentação oficial' },
            { tecnologia: 'SQLite', criterio: 'Transações', evidencia: 'Manual de referência' },
        ];
        const migrado = lerProjeto(JSON.stringify(dados));
        expect(migrado.conteudos['comparativo-tecnologias']).toBe(
            'Tecnologia: PostgreSQL\nCritério: Transações\nEvidência: Documentação oficial\n\n'
            + 'Tecnologia: SQLite\nCritério: Transações\nEvidência: Manual de referência');
        expect(lerProjeto(escreverProjeto(migrado))).toEqual(migrado);
    });

    it('rejeita arquivos excessivos sem leitura e JSON malformado', async () => {
        const text = vi.fn();
        await expect(importarProjeto({ size: LIMITE_ARQUIVO + 1, text })).rejects.toThrow('excede');
        expect(text).not.toHaveBeenCalled();
        expect(() => lerProjeto('{')).toThrow('JSON válido');
    });

    it('rejeita estrutura desconhecida, dados obsoletos e campos fora do esquema', () => {
        const texto = escreverProjeto(prepararProjeto());
        const alteracoes = [
            (dados) => { dados.aplicacao = 'Outra'; },
            (dados) => { dados.versaoEstrutura = 4; },
            (dados) => { dados.versaoModelo = '2025'; },
            (dados) => { delete dados.projeto.titulo; },
            (dados) => { dados.projeto.integrantes = Array(LIMITE_LINHAS + 1).fill('Ana'); },
            (dados) => { dados.secoes.resumo.conteudo = 'x'.repeat(LIMITE_TEXTO + 1); },
            (dados) => { dados.secoes.resumo.validacao = { pontuacao: 100 }; },
            (dados) => { dados.secoes.resumo.conteudo = { filho: { filho: {} } }; },
            (dados) => { dados.secoes['requisitos-funcionais'].conteudo[0].constructor = 'inválido'; },
            (dados) => { dados.projeto = JSON.parse('{"__proto__":{"poluido":true}}'); },
            (dados) => { dados.secoes.resumo.prototype = {}; },
        ];
        for (const alterar of alteracoes) {
            const dados = JSON.parse(texto);
            alterar(dados);
            expect(() => lerProjeto(JSON.stringify(dados))).toThrow();
        }
        expect({}.poluido).toBeUndefined();
    });
});

describe('Armazenamento local', () => {
    beforeEach(() => localStorage.clear());
    afterEach(() => vi.restoreAllMocks());

    it('limpa somente o projeto armazenado e permite gravar um novo', () => {
        const armazenamento = armazenamentoProjeto();
        armazenamento.carregar();
        armazenamento.salvar(prepararProjeto());
        localStorage.setItem('outra-aplicacao', 'preservar');
        expect(armazenamento.limpar()).toEqual(criarProjeto());
        expect(localStorage.getItem(CHAVE_PROJETO)).toBeNull();
        expect(localStorage.getItem('outra-aplicacao')).toBe('preservar');
        expect(armazenamento.salvar(prepararProjeto('Novo'))).toBe('salvo');
    });

    it('preserva o registro inválido até a substituição explícita', () => {
        localStorage.setItem(CHAVE_PROJETO, '{');
        const servico = armazenamentoProjeto();
        expect(servico.carregar()).toEqual(criarProjeto());
        expect(servico.salvar(prepararProjeto())).toBe('invalido');
        expect(localStorage.getItem(CHAVE_PROJETO)).toBe('{');
        expect(servico.salvar(prepararProjeto(), { substituir: true })).toBe('salvo');
        expect(armazenamentoProjeto().carregar()).toEqual(prepararProjeto());
    });

    it('protege gravações de outra aba e permite recuperação com autorização', () => {
        const primeiraAba = armazenamentoProjeto();
        const segundaAba = armazenamentoProjeto();
        primeiraAba.carregar();
        segundaAba.carregar();
        primeiraAba.salvar(prepararProjeto('Primeiro'));
        expect(segundaAba.salvar(prepararProjeto('Segundo'))).toBe('conflito');
        expect(armazenamentoProjeto().carregar().identificacao.titulo).toBe('Primeiro');
        expect(segundaAba.salvar(prepararProjeto('Segundo'), { substituir: true })).toBe('salvo');
        expect(armazenamentoProjeto().carregar().identificacao.titulo).toBe('Segundo');
    });

    it('relata indisponibilidade e preserva o último registro quando a gravação falha', () => {
        const indisponivel = armazenamentoProjeto(() => { throw new Error('Bloqueado'); });
        expect(indisponivel.carregar()).toEqual(criarProjeto());
        expect(indisponivel.salvar(prepararProjeto())).toBe('indisponivel');
        const servico = armazenamentoProjeto();
        servico.carregar();
        servico.salvar(prepararProjeto());
        vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('Cota'); });
        expect(servico.salvar(prepararProjeto('Rascunho'))).toBe('indisponivel');
        expect(armazenamentoProjeto().carregar().identificacao.titulo).toBe('Estoque');
    });
});

describe('Fluxo de arquivos na interface', () => {
    let encerrar;

    beforeEach(() => {
        localStorage.clear();
        localStorage.setItem(CHAVE_PROJETO, escreverProjeto(prepararProjeto()));
        history.replaceState(null, '', '/#/documentacao/identificacao');
        document.body.replaceChildren(document.createElement('div'));
        encerrar = iniciarAplicacao(document.body.firstElementChild);
    });

    afterEach(() => {
        encerrar();
        vi.restoreAllMocks();
        vi.unstubAllGlobals();
    });

    function escolher(texto) {
        const arquivo = document.querySelector('input[type="file"]');
        Object.defineProperty(arquivo, 'files', {
            configurable: true, value: [{ size: texto.length, text: async () => texto }],
        });
        arquivo.dispatchEvent(new Event('change'));
    }

    const tituloVisivel = () => document.querySelector('main input').value;
    const mensagem = () => document.querySelector('.mensagem-notificacao').textContent;

    it('valida antes de pedir confirmação e mantém o projeto se o usuário cancelar', async () => {
        const confirmar = vi.spyOn(window, 'confirm').mockReturnValue(false);
        escolher('{');
        await vi.waitFor(() => expect(mensagem()).toContain('JSON válido'));
        expect(confirmar).not.toHaveBeenCalled();
        escolher(escreverProjeto(prepararProjeto('Outro')));
        await vi.waitFor(() => expect(mensagem()).toContain('cancelada'));
        expect(tituloVisivel()).toBe('Estoque');
        expect(armazenamentoProjeto().carregar().identificacao.titulo).toBe('Estoque');
    });

    it('substitui projeto confirmado e mantém o atual se o próximo arquivo falhar na gravação', async () => {
        vi.spyOn(window, 'confirm').mockReturnValue(true);
        escolher(escreverProjeto(prepararProjeto('Importado')));
        await vi.waitFor(() => expect(mensagem()).toContain('importado e salvo'));
        expect(tituloVisivel()).toBe('Importado');
        expect(armazenamentoProjeto().carregar().identificacao.titulo).toBe('Importado');

        vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('Cota'); });
        escolher(escreverProjeto(prepararProjeto('Sem espaço')));
        await vi.waitFor(() => expect(mensagem()).toContain('preservado'));
        expect(tituloVisivel()).toBe('Importado');
    });

    it('gera um download JSON com o projeto atual', async () => {
        const dados = vi.fn(() => 'blob:http://localhost/backup');
        const revogar = vi.fn();
        vi.stubGlobal('URL', { createObjectURL: dados, revokeObjectURL: revogar });
        const clicar = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function () {
            expect(this.download).toBe('minhadoc-projeto.json');
        });
        const agendar = vi.spyOn(window, 'setTimeout').mockReturnValue(1);
        exportarProjeto(prepararProjeto());
        const [liberar] = agendar.mock.calls[0];
        agendar.mockRestore();
        expect(clicar).toHaveBeenCalledOnce();
        const arquivo = dados.mock.calls[0][0];
        expect(arquivo.type).toBe('application/json');
        const leitor = new FileReader();
        const leitura = new Promise((resolver) => {
            leitor.onload = () => resolver(leitor.result);
            leitor.readAsText(arquivo);
        });
        expect(lerProjeto(await leitura)).toEqual(prepararProjeto());
        liberar();
        expect(revogar).toHaveBeenCalledOnce();
    });
});
