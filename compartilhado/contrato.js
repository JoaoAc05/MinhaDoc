export const VERSAO_CRITERIOS = 3;
export const contarPalavras = (texto) => texto.match(/\S+/gu)?.length ?? 0;
export const FAIXA_PALAVRAS_RESUMO = { minimo: 200, maximo: 300 };
export const ACAO_TURNSTILE = 'validar_secao';
export const ETAPAS = ['', 'I', 'II', 'III', 'IV'];
export const LIMITE_CORPO = 384 * 1024;
export const LIMITE_CONTEUDO_AVALIACAO = 24_000;
export const LIMITE_CHAVE_GEMINI = 256;
export const chaveGeminiValida = (chave) => typeof chave === 'string' && chave.length <= LIMITE_CHAVE_GEMINI
    && chave === chave.trim() && /^(?:[A-Za-z0-9_-]{20,}|AQ\.[A-Za-z0-9_-]{17,}={0,2})$/.test(chave);

export const objeto = (valor, campos) =>
    valor !== null && typeof valor === 'object' && !Array.isArray(valor)
    && Object.keys(valor).length === campos.length && campos.every((campo) => Object.hasOwn(valor, campo));

export const texto = (valor, limite) => typeof valor === 'string' && valor.length <= limite;

const textoPreenchido = (valor, limite) => texto(valor, limite) && Boolean(valor.trim());

function lista(valor, maximo, verificar) {
    return Array.isArray(valor) && valor.length <= maximo && valor.every(verificar);
}

export function dadosAvaliacaoValidos(valor) {
    return objeto(valor, ['resumo', 'criterios', 'pontosPositivos', 'pontosMelhoria', 'perguntasNorteadoras', 'analiseTextual'])
        && textoPreenchido(valor.resumo, 800)
        && lista(valor.criterios, 5, (item) => objeto(item, ['id', 'pontuacao', 'observacao'])
            && typeof item.id === 'string' && /^[a-z-]{1,40}$/.test(item.id)
            && Number.isInteger(item.pontuacao) && item.pontuacao >= 0 && item.pontuacao <= 100
            && textoPreenchido(item.observacao, 350))
        && valor.criterios.length > 0
        && lista(valor.pontosPositivos, 4, (item) => textoPreenchido(item, 350))
        && lista(valor.pontosMelhoria, 4, (item) => objeto(item, ['trecho', 'problema', 'orientacao'])
            && texto(item.trecho, 250) && textoPreenchido(item.problema, 350) && textoPreenchido(item.orientacao, 350))
        && lista(valor.perguntasNorteadoras, 4, (item) => textoPreenchido(item, 350))
        && lista(valor.analiseTextual, 4, (item) => objeto(item, ['categoria', 'trecho', 'explicacao', 'orientacao'])
            && textoPreenchido(item.categoria, 80) && texto(item.trecho, 250)
            && textoPreenchido(item.explicacao, 350) && textoPreenchido(item.orientacao, 350));
}

export function situacaoAvaliacao(pontuacao) {
    if (pontuacao >= 85) return 'Muito adequado';
    if (pontuacao >= 70) return 'Adequado';
    if (pontuacao >= 40) return 'Necessita de melhorias';
    return 'Insuficiente';
}

export function avaliacaoValida(valor) {
    if (!objeto(valor, ['pontuacao', 'situacao', 'dados', 'identificadorConteudo', 'dataValidacao', 'versaoCriterios'])) return false;
    return Number.isInteger(valor.pontuacao) && valor.pontuacao >= 0 && valor.pontuacao <= 100
        && valor.situacao === situacaoAvaliacao(valor.pontuacao) && dadosAvaliacaoValidos(valor.dados)
        && typeof valor.identificadorConteudo === 'string' && /^[a-f0-9]{64}$/.test(valor.identificadorConteudo)
        && typeof valor.dataValidacao === 'string' && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(valor.dataValidacao)
        && Number.isFinite(Date.parse(valor.dataValidacao))
        && Number.isSafeInteger(valor.versaoCriterios) && valor.versaoCriterios >= 1;
}

export async function identificarConteudo({ identificadorSecao, tituloProjeto, etapaProjeto, conteudo }) {
    const dados = JSON.stringify([VERSAO_CRITERIOS, identificadorSecao, tituloProjeto, etapaProjeto, conteudo]);
    const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(dados));
    return Array.from(new Uint8Array(hash), (byte) => byte.toString(16).padStart(2, '0')).join('');
}
