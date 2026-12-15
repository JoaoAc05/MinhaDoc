import { contarPalavras, FAIXA_PALAVRAS_RESUMO } from '../../../compartilhado/contrato.js';

const NOTA_MAXIMA_INSUFICIENTE = 39;
const NOTA_MAXIMA_NECESSITA_MELHORIAS = 69;
const CITACAO_NARRATIVA = /\p{Lu}[\p{L}.]*(?:[ \t]+[\p{L}.]+){0,6}[ \t]*\((?:18|19|20)\d{2}[a-z]?(?:[,;][^)]*)?\)/u;
const CITACAO_PARENTETICA = /\([^()]*\p{L}[^()]*,\s*(?:18|19|20)\d{2}[a-z]?(?=[\s,;)])/u;

function orientar(dados, problema, orientacao) {
    dados.pontosMelhoria = [{ trecho: '', problema, orientacao }, ...dados.pontosMelhoria].slice(0, 4);
}

export function aplicarRegras({ identificadorSecao, conteudo }, dados, pontuacao) {
    if (identificadorSecao === 'resumo') {
        const total = contarPalavras(conteudo);
        const { minimo, maximo } = FAIXA_PALAVRAS_RESUMO;
        if (total < minimo || total > maximo) {
            orientar(dados, `O resumo tem ${total} ${total === 1 ? 'palavra' : 'palavras'} e está fora da faixa prevista.`,
                `Revise o texto para ficar entre ${minimo} e ${maximo} palavras, preservando objetivo, método, resultados e conclusões cabíveis à etapa.`);
            return Math.min(pontuacao, NOTA_MAXIMA_NECESSITA_MELHORIAS);
        }
    }
    if (identificadorSecao === 'objetivos-especificos') {
        const total = conteudo.filter((item) => item.trim()).length;
        if (total > 6) {
            orientar(dados, `Foram registrados ${total} objetivos específicos. O limite é seis.`,
                'Condense ou unifique etapas relacionadas para chegar a três a cinco objetivos. Ao concluir todos, a equipe deve ter alcançado o objetivo geral.');
            return Math.min(pontuacao, NOTA_MAXIMA_INSUFICIENTE);
        }
    }
    if (identificadorSecao === 'introducao' && !CITACAO_NARRATIVA.test(conteudo) && !CITACAO_PARENTETICA.test(conteudo)) {
        orientar(dados, 'A introdução não apresenta citação identificável no formato autor-data.',
            'Contextualize e delimite a problemática. Inclua citações de fontes verificáveis que sustentem os dados ou as afirmações sobre o problema.');
        return Math.min(pontuacao, NOTA_MAXIMA_INSUFICIENTE);
    }
    const prefixo = { 'requisitos-funcionais': 'RF', 'requisitos-nao-funcionais': 'RNF' }[identificadorSecao];
    if (prefixo) {
        const linhas = conteudo.filter(({ codigo, descricao }) => codigo.trim() || descricao.trim());
        const foraDoPadrao = linhas.some(({ codigo }, indice) => codigo !== `${prefixo} ${String(indice + 1).padStart(2, '0')}`);
        if (foraDoPadrao) {
            orientar(dados, 'Há códigos ausentes, fora do formato ou fora da sequência.',
                `Numere os requisitos na ordem em que aparecem, usando ${prefixo} 01, ${prefixo} 02 e assim por diante. Mantenha um espaço entre o prefixo e o número.`);
        }
    }
    return pontuacao;
}
