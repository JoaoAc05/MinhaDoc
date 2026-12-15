import { webcrypto } from 'node:crypto';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { iniciarAplicacao } from '../fonte/principal.js';
import { criarNotificacao } from '../fonte/componentes/notificacao.js';
import { criarProjeto } from '../fonte/estado/projeto.js';
import { lerProjeto, escreverProjeto } from '../fonte/servicos/formato-projeto.js';
import { CHAVE_INTERVALO, criarIntervalo, testarConexao } from '../fonte/servicos/validacao.js';
import { identificarConteudo, situacaoAvaliacao, VERSAO_CRITERIOS } from '../compartilhado/contrato.js';
import { dadosExemplo } from './avaliacao-exemplo.js';

let encerrar;

beforeEach(() => {
    localStorage.clear();
    vi.stubGlobal('crypto', webcrypto);
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    vi.stubGlobal('turnstile', {
        render(no, opcoes) { opcoes.callback('token-simulado'); return 'widget'; },
        remove() {},
    });
    if (!HTMLDialogElement.prototype.showModal) HTMLDialogElement.prototype.showModal = function () { this.open = true; };
    if (!HTMLDialogElement.prototype.close) HTMLDialogElement.prototype.close = function () { this.open = false; };
    history.replaceState(null, '', '/#/documentacao/resumo');
    document.body.replaceChildren(document.createElement('div'));
});

afterEach(() => {
    encerrar?.();
    encerrar = undefined;
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});

function resultado(identificadorConteudo) {
    return { pontuacao: 78, situacao: situacaoAvaliacao(78), dados: dadosExemplo, identificadorConteudo,
        dataValidacao: '2026-11-29T20:00:00.000Z', versaoCriterios: VERSAO_CRITERIOS };
}

it('migra backups 0.2 e preserva avaliações válidas no novo formato', async () => {
    const projeto = criarProjeto();
    const legado = JSON.parse(escreverProjeto(projeto));
    legado.versaoEstrutura = 1;
    expect(lerProjeto(JSON.stringify(legado))).toEqual(projeto);
    projeto.validacoes.resumo = resultado('a'.repeat(64));
    expect(lerProjeto(escreverProjeto(projeto))).toEqual(projeto);
    const versaoDois = JSON.parse(escreverProjeto(projeto));
    versaoDois.versaoEstrutura = 2;
    versaoDois.secoes.resumo.validacao.situacao = 'adequado';
    expect(lerProjeto(JSON.stringify(versaoDois))).toEqual(projeto);
});

it('persiste intervalo separado, libera apenas a reserva atual e expira após 300 segundos', () => {
    const agora = vi.spyOn(Date, 'now').mockReturnValue(1000);
    const primeiro = criarIntervalo();
    const reserva = primeiro.reservar();
    expect(criarIntervalo().restante()).toBe(300);
    expect(criarIntervalo().reservar()).toBeNull();
    primeiro.liberar(reserva + 1);
    expect(Number(localStorage.getItem(CHAVE_INTERVALO))).toBe(reserva);
    agora.mockReturnValue(301_000);
    expect(criarIntervalo().restante()).toBe(0);
});

it('salva a chave apenas na sessão e valida com ela durante o intervalo institucional', async () => {
    const chave = 'AQ.chave-propria-ficticia-do-aluno';
    const fetch = vi.fn(async (endereco, opcoes) => {
        const { chaveGemini, tokenVerificacao, ...consulta } = JSON.parse(opcoes.body);
        expect(chaveGemini).toBe(chave);
        expect(tokenVerificacao).toBe('token-simulado');
        return Response.json(resultado(await identificarConteudo(consulta)));
    });
    vi.stubGlobal('fetch', fetch);
    const reserva = criarIntervalo().reservar();
    history.replaceState(null, '', '/#/configuracao');
    encerrar = iniciarAplicacao(document.body.firstElementChild, { endereco: 'https://api.example.com/validar', chaveSite: 'teste' });
    expect(document.querySelector('a[aria-label="Configuração"]').getAttribute('aria-current')).toBe('page');
    const salvarChave = [...document.querySelectorAll('button')].find((botao) => botao.textContent === 'Usar minha chave');
    salvarChave.click();
    const notificacao = document.querySelector('.notificacao');
    expect(notificacao.hidden).toBe(false);
    expect(notificacao.querySelector('[role="alert"]').textContent).toContain('Google AI Studio');
    expect(notificacao.querySelector('button')).toBeNull();
    document.querySelector('#chave-gemini').value = chave;
    salvarChave.click();
    expect(notificacao.dataset.tipo).toBe('sucesso');
    expect(salvarChave.hidden).toBe(true);
    expect(document.querySelector('#chave-gemini').value).toBe('');
    expect(JSON.stringify(localStorage)).not.toContain(chave);
    history.replaceState(null, '', '/#/documentacao/resumo');
    window.dispatchEvent(new Event('hashchange'));
    const editor = document.querySelector('textarea');
    editor.value = 'Conteúdo fictício.';
    editor.dispatchEvent(new Event('input', { bubbles: true }));
    document.querySelector('.bloco-validacao button').click();
    await vi.waitFor(() => expect(document.querySelector('.bloco-validacao dialog button:last-child').disabled).toBe(false));
    document.querySelector('.bloco-validacao dialog button:last-child').click();
    await vi.waitFor(() => expect(document.querySelector('.estado-secao').textContent).toBe('Avaliado'));
    expect(fetch).toHaveBeenCalledOnce();
    expect(localStorage.getItem(CHAVE_INTERVALO)).toBe(String(reserva));
});

it('oculta o popup cinco segundos após a mensagem mais recente', () => {
    vi.useFakeTimers();
    try {
        const { painel, informar } = criarNotificacao();
        informar('Primeira mensagem');
        vi.advanceTimersByTime(4999);
        expect(painel.hidden).toBe(false);
        informar('Segunda mensagem');
        vi.advanceTimersByTime(4999);
        expect(painel.hidden).toBe(false);
        vi.advanceTimersByTime(1);
        expect(painel.hidden).toBe(true);
    } finally {
        vi.useRealTimers();
    }
});

it('orienta a atualizar o Worker quando ele não reconhece a operação de teste', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(Response.json({ codigo: 'entrada-invalida', consumida: false }, { status: 400 })));
    await expect(testarConexao('https://api.example.com/validar', 'chave-ficticia', 'token'))
        .resolves.toEqual({ erro: 'A API recusou o teste de conexão. Confira se o Worker publicado está atualizado.' });
});

it('envia somente após consentimento, salva o resultado, reaproveita e sinaliza edição', async () => {
    const fetch = vi.fn(async (endereco, opcoes) => {
        const { tokenVerificacao, ...consulta } = JSON.parse(opcoes.body);
        expect(tokenVerificacao).toBe('token-simulado');
        expect(Object.keys(consulta)).toEqual(['identificadorSecao', 'tituloProjeto', 'etapaProjeto', 'conteudo']);
        return Response.json(resultado(await identificarConteudo(consulta)));
    });
    vi.stubGlobal('fetch', fetch);
    const configuracao = { endereco: 'https://api.example.com/validar', chaveSite: 'teste' };
    encerrar = iniciarAplicacao(document.body.firstElementChild, configuracao);
    const editar = (texto) => {
        const editor = document.querySelector('textarea');
        editor.value = texto;
        editor.dispatchEvent(new Event('input', { bubbles: true }));
    };
    editar('Proposta inicial.');
    document.querySelector('.bloco-validacao button').click();
    await vi.waitFor(() => expect(document.querySelector('.bloco-validacao dialog button:last-child').disabled).toBe(false));
    expect(fetch).not.toHaveBeenCalled();
    document.querySelector('.bloco-validacao dialog button:last-child').click();
    await vi.waitFor(() => expect(document.querySelector('.estado-secao').textContent).toBe('Avaliado'));
    expect(fetch).toHaveBeenCalledOnce();
    expect(document.querySelector('.resultado-validacao').textContent).toContain('78/100');

    encerrar();
    localStorage.removeItem(CHAVE_INTERVALO);
    encerrar = iniciarAplicacao(document.body.firstElementChild, configuracao);
    await vi.waitFor(() => expect(document.querySelector('.estado-secao').textContent).toBe('Avaliado'));
    expect(document.querySelector('.bloco-validacao button').disabled).toBe(true);
    editar('Proposta revisada.');
    await vi.waitFor(() => expect(document.querySelector('.estado-secao').textContent).toBe('Avaliação desatualizada'));
    expect(document.querySelector('.resultado-validacao').textContent).toContain('78/100');

    let responder;
    fetch.mockImplementationOnce(() => new Promise((resolver) => { responder = resolver; }));
    document.querySelector('.bloco-validacao button').click();
    await vi.waitFor(() => expect(document.querySelector('.bloco-validacao dialog button:last-child').disabled).toBe(false));
    document.querySelector('.bloco-validacao dialog button:last-child').click();
    await vi.waitFor(() => expect(fetch).toHaveBeenCalledTimes(2));
    expect(document.querySelector('.estado-secao').textContent).toBe('Avaliação em andamento…');
    expect(document.querySelector('.resultado-validacao')).toBeNull();

    const { tokenVerificacao, ...consulta } = JSON.parse(fetch.mock.calls[1][1].body);
    expect(tokenVerificacao).toBe('token-simulado');
    responder(Response.json({ ...resultado(await identificarConteudo(consulta)), pontuacao: 83 }));
    await vi.waitFor(() => expect(document.querySelector('.resultado-validacao').textContent).toContain('83/100'));
});
