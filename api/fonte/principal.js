import { LIMITE_CORPO } from '../../compartilhado/contrato.js';
import { rubricas } from './criterios/indice.js';
import { validarEntrada } from './entrada.js';
import { FalhaHttp, lerJsonLimitado } from './http.js';
import { avaliarComGemini, testarGemini, verificarTurnstile } from './provedores.js';

function origemPermitida(origem, ambiente) {
    if (!origem || !ambiente.ORIGENS_PERMITIDAS?.split(',').map((item) => item.trim()).includes(origem)) return false;
    try {
        const url = new URL(origem);
        return url.protocol === 'https:' && url.origin === origem;
    } catch {
        return false;
    }
}

function resposta(origem, status, corpo, extras = {}) {
    const headers = {
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
        'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
        Vary: 'Origin, Access-Control-Request-Method, Access-Control-Request-Headers',
        ...(origem ? { 'Access-Control-Allow-Origin': origem } : {}),
        ...extras,
    };
    return corpo === null ? new Response(null, { status, headers }) : Response.json(corpo, { status, headers });
}

export function criarWorker(requisitar = (...argumentos) => fetch(...argumentos)) {
    return {
        async fetch(requisicao, ambiente) {
            const origem = requisicao.headers.get('origin');
            if (!origemPermitida(origem, ambiente)) return resposta(null, 403, { codigo: 'origem-negada', consumida: false });
            if (new URL(requisicao.url).pathname !== '/validar') {
                return resposta(origem, 404, { codigo: 'rota-invalida', consumida: false });
            }
            if (requisicao.method === 'OPTIONS') {
                return resposta(origem, 204, null, {
                    'Access-Control-Allow-Methods': 'POST',
                    'Access-Control-Allow-Headers': 'Content-Type',
                    'Access-Control-Max-Age': '300',
                });
            }
            if (requisicao.method !== 'POST') {
                return resposta(origem, 405, { codigo: 'metodo-invalido', consumida: false }, { Allow: 'POST, OPTIONS' });
            }

            let consultaIniciada = false;
            try {
                if (requisicao.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
                    throw new FalhaHttp(415, 'tipo-invalido');
                }
                const dados = await lerJsonLimitado(requisicao, LIMITE_CORPO,
                    new FalhaHttp(413, 'corpo-grande'), new FalhaHttp(400, 'entrada-invalida'));
                const { tokenVerificacao, chaveGemini, consulta, teste } = validarEntrada(dados);
                const chave = chaveGemini ?? ambiente.CHAVE_API_GEMINI;
                const limiteConsultas = chaveGemini ? ambiente.LIMITE_CHAVE_PROPRIA : ambiente.LIMITE_VALIDACAO;
                if (!chave || !ambiente.CHAVE_SECRETA_TURNSTILE
                    || ambiente.MODELO_GEMINI !== 'gemini-3.1-flash-lite'
                    || !ambiente.LIMITE_VERIFICACAO || !limiteConsultas) {
                    throw new FalhaHttp(503, 'nao-configurado');
                }
                const verificacoes = await ambiente.LIMITE_VERIFICACAO.limit({ key: 'verificacao' });
                if (!verificacoes.success) throw new FalhaHttp(429, 'limite-api');
                await verificarTurnstile(tokenVerificacao, new URL(origem).hostname, ambiente, requisitar);
                const limite = await limiteConsultas.limit({ key: 'avaliacao' });
                if (!limite.success) throw new FalhaHttp(429, 'limite-api');
                consultaIniciada = true;
                const modelo = ambiente.MODELO_GEMINI;
                const resultado = teste ? await testarGemini(modelo, chave, requisitar)
                    : await avaliarComGemini(consulta, rubricas[consulta.identificadorSecao], modelo, chave, requisitar, Boolean(chaveGemini));
                return resposta(origem, 200, resultado);
            } catch (erro) {
                if (!(erro instanceof FalhaHttp)) erro = new FalhaHttp(503, 'servico-indisponivel', consultaIniciada);
                return resposta(origem, erro.status, { codigo: erro.message, consumida: erro.consumida });
            }
        },
    };
}

export default criarWorker();
