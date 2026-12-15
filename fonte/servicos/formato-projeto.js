import { topicos } from '../secoes/indice.js';
import { criarProjeto } from '../estado/projeto.js';
import { LIMITE_ARQUIVO, LIMITE_CAMPO, LIMITE_LINHAS, LIMITE_TEXTO } from '../estado/limites.js';
import { avaliacaoValida, situacaoAvaliacao } from '../../compartilhado/contrato.js';

const APLICACAO = 'MinhaDoc';
const VERSAO_ESTRUTURA = 3;
const VERSAO_MODELO = '2026';
const EDITAVEIS = topicos.filter(({ tipo }) => tipo !== 'orientacao');
const CAMPOS = Object.keys(criarProjeto().identificacao);
const CAMPOS_ARQUIVO = CAMPOS.map((chave) => chave === 'mentor' ? 'orientador' : chave);
const ETAPAS = ['', 'I', 'II', 'III', 'IV'];

function exigir(condicao) {
    if (!condicao) throw new Error('O arquivo contém campos inválidos ou excede os limites do projeto.');
}

function objeto(valor, chaves) {
    exigir(valor !== null && typeof valor === 'object' && !Array.isArray(valor));
    exigir(Object.keys(valor).length === chaves.length && chaves.every((chave) => Object.hasOwn(valor, chave)));
    return valor;
}

function texto(valor, limite = LIMITE_CAMPO) {
    exigir(typeof valor === 'string' && valor.length <= limite);
    return valor;
}

function lista(valor, lerItem) {
    exigir(Array.isArray(valor) && valor.length <= LIMITE_LINHAS);
    return valor.map(lerItem);
}

export function lerConteudo(valor, secao) {
    if (secao.tipo === 'texto') return texto(valor, secao.limiteTexto ?? LIMITE_TEXTO);
    if (secao.tipo === 'lista') return lista(valor, (item) => texto(item));
    const colunas = Object.keys(secao.colunas);
    return lista(valor, (linha) => {
        objeto(linha, colunas);
        return Object.fromEntries(colunas.map((chave) => [chave, texto(linha[chave])]));
    });
}

function migrarComparativo(valor) {
    const colunas = { tecnologia: 'Tecnologia', criterio: 'Critério', evidencia: 'Evidência' };
    const linhas = lerConteudo(valor, { tipo: 'tabela', colunas });
    return linhas.map((linha) => Object.entries(colunas).flatMap(([chave, rotulo]) =>
        linha[chave].trim() ? [rotulo + ': ' + linha[chave]] : []).join('\n')).filter(Boolean).join('\n\n');
}

function migrarSituacao(avaliacao) {
    const rotulos = {
        'muito adequado': 'Muito adequado', adequado: 'Adequado',
        'necessita melhorias': 'Necessita de melhorias', insuficiente: 'Insuficiente',
    };
    if (!Object.hasOwn(rotulos, avaliacao?.situacao)) return avaliacao;
    const situacao = rotulos[avaliacao.situacao];
    return situacao === situacaoAvaliacao(avaliacao.pontuacao) ? { ...avaliacao, situacao } : avaliacao;
}

function lerEstrutura(dados, verificarValidacao) {
    objeto(dados, ['aplicacao', 'versaoEstrutura', 'versaoModelo', 'projeto', 'secoes']);
    if (dados.versaoModelo !== VERSAO_MODELO) {
        throw new Error('O modelo documental deste arquivo não é compatível com esta versão.');
    }
    const projeto = objeto(dados.projeto, CAMPOS_ARQUIVO);
    const secoes = objeto(dados.secoes, EDITAVEIS.map(({ identificador }) => identificador));
    exigir(ETAPAS.includes(projeto.etapa));
    const validacoes = {};
    return {
        identificacao: Object.fromEntries(CAMPOS.map((chave, indice) => {
            const valor = projeto[CAMPOS_ARQUIVO[indice]];
            return [chave, chave === 'integrantes' ? lista(valor, (item) => texto(item)) : texto(valor)];
        })),
        conteudos: Object.fromEntries(EDITAVEIS.map((secao) => {
            const id = secao.identificador;
            const { conteudo, validacao } = objeto(secoes[id], ['conteudo', 'validacao']);
            const avaliacao = dados.versaoEstrutura === 2 ? migrarSituacao(validacao) : validacao;
            exigir(avaliacao === null || verificarValidacao(avaliacao));
            if (avaliacao !== null) validacoes[id] = avaliacao;
            const migrar = dados.versaoEstrutura < VERSAO_ESTRUTURA
                && id === 'comparativo-tecnologias' && Array.isArray(conteudo);
            return [id, lerConteudo(migrar ? migrarComparativo(conteudo) : conteudo, secao)];
        })),
        validacoes,
    };
}

export function lerProjeto(conteudo) {
    if (new TextEncoder().encode(conteudo).length > LIMITE_ARQUIVO) {
        throw new Error('O arquivo excede o limite de 4 MiB.');
    }
    let dados;
    try {
        dados = JSON.parse(conteudo);
    } catch {
        throw new Error('O arquivo não contém JSON válido.');
    }
    if (dados?.aplicacao !== APLICACAO) throw new Error('Selecione um arquivo de projeto do MinhaDoc.');
    switch (dados.versaoEstrutura) {
        case 1: return lerEstrutura(dados, () => false);
        case 2:
        case 3: return lerEstrutura(dados, avaliacaoValida);
        default: throw new Error('A versão do arquivo não é compatível com esta versão do MinhaDoc.');
    }
}

export function escreverProjeto({ identificacao, conteudos, validacoes }) {
    return JSON.stringify({
        aplicacao: APLICACAO,
        versaoEstrutura: VERSAO_ESTRUTURA,
        versaoModelo: VERSAO_MODELO,
        projeto: Object.fromEntries(CAMPOS.map((chave, indice) => [CAMPOS_ARQUIVO[indice], identificacao[chave]])),
        secoes: Object.fromEntries(EDITAVEIS.map(({ identificador }) => [
            identificador, { conteudo: conteudos[identificador], validacao: validacoes[identificador] ?? null },
        ])),
    });
}
