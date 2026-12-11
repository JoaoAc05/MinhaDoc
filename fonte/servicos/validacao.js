import { avaliacaoValida, identificarConteudo } from '../../compartilhado/contrato.js';
import { lerConteudo } from './formato-projeto.js';

export const CHAVE_INTERVALO = 'minhadoc.avaliacao.ate';
export const INTERVALO = 300_000;

export const configuracaoValidacao = {
    endereco: import.meta.env.VITE_API_VALIDACAO_URL?.trim(),
    chaveSite: import.meta.env.VITE_TURNSTILE_SITE_KEY?.trim(),
};

const MENSAGENS = {
    'cota-gemini': 'O Gemini atingiu o limite de solicitações ou de cota da chave usada. Tente novamente mais tarde.',
    'chave-invalida': 'O formato da chave Gemini é inválido.',
    'chave-ou-modelo': 'O Gemini recusou a solicitação. Confira a chave e o acesso do seu projeto ao modelo configurado.',
    'limite-api': 'A API está recebendo muitas solicitações. Tente novamente em instantes.',
    'token-invalido': 'A verificação expirou ou falhou. Abra a validação novamente.',
    'nao-configurado': 'A avaliação por IA ainda não foi configurada. Avise o responsável pelo MinhaDoc.',
    'verificacao-nao-configurada': 'A verificação de segurança precisa de configuração. Avise o responsável pelo MinhaDoc.',
    'verificacao-indisponivel': 'A verificação de segurança está indisponível. Tente novamente mais tarde.',
    'provedor-indisponivel': 'O Gemini está indisponível para avaliar o texto. Tente novamente mais tarde.',
    'conteudo-extenso': 'O conteúdo é extenso demais para uma avaliação. Limite a solicitação a 24.000 unidades de texto.',
    'resposta-invalida': 'A resposta do Gemini não pôde ser utilizada.',
};

export function montarConsulta(projeto, secao) {
    return {
        identificadorSecao: secao.identificador,
        tituloProjeto: projeto.identificacao.titulo,
        etapaProjeto: projeto.identificacao.etapa,
        conteudo: lerConteudo(projeto.conteudos[secao.identificador], secao),
    };
}

export function criarIntervalo() {
    let memoria = 0;
    function ler() {
        try {
            const valor = window.localStorage.getItem(CHAVE_INTERVALO);
            if (valor === null) return memoria;
            const salvo = Number(valor) || 0;
            return Math.max(salvo, memoria);
        } catch {
            return memoria;
        }
    }
    function escrever(valor) {
        memoria = valor;
        try {
            window.localStorage.setItem(CHAVE_INTERVALO, String(valor));
        } catch {
            // O intervalo continua válido em memória quando o navegador bloqueia a gravação.
        }
    }
    return {
        restante: () => Math.max(0, Math.ceil((ler() - Date.now()) / 1000)),
        reservar() {
            if (ler() > Date.now()) return null;
            const reserva = Date.now() + INTERVALO;
            escrever(reserva);
            return reserva;
        },
        liberar(reserva) {
            if (ler() === reserva) escrever(0);
        },
    };
}

async function enviarSolicitacao(endereco, dadosEnvio) {
    const resposta = await fetch(endereco, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dadosEnvio),
        signal: AbortSignal.timeout(30_000),
        credentials: 'omit',
        redirect: 'error',
    });
    const dados = await resposta.json();
    if (!resposta.ok) {
        return { codigo: dados?.codigo, erro: MENSAGENS[dados?.codigo],
            liberarIntervalo: dados?.consumida === false };
    }
    return { dados };
}

export async function testarConexao(endereco, chaveGemini, tokenVerificacao) {
    const { dados, erro, codigo } = await enviarSolicitacao(endereco, { operacao: 'testar-conexao', chaveGemini, tokenVerificacao });
    if (dados?.conectado === true) return {};
    if (codigo === 'entrada-invalida') {
        return { erro: 'A API recusou o teste de conexão. Confira se o Worker publicado está atualizado.' };
    }
    return { erro: erro ?? 'O teste de conexão está indisponível. Tente novamente mais tarde.' };
}

export async function solicitarAvaliacao(endereco, consulta, tokenVerificacao, chaveGemini) {
    const resposta = await enviarSolicitacao(endereco, {
        ...consulta, tokenVerificacao, ...(chaveGemini ? { chaveGemini } : {}),
    });
    if (!Object.hasOwn(resposta, 'dados')) {
        return { erro: resposta.erro ?? 'A avaliação está indisponível. Tente novamente mais tarde.',
            liberarIntervalo: resposta.liberarIntervalo };
    }
    const { dados } = resposta;
    if (!avaliacaoValida(dados) || dados.identificadorConteudo !== await identificarConteudo(consulta)) {
        return { erro: MENSAGENS['resposta-invalida'] };
    }
    return { avaliacao: dados };
}
