import { elemento } from './elementos.js';

function grupo(titulo, itens) {
    if (!itens.length) return [];
    return [elemento('h3', {}, titulo),
        elemento('ul', {}, ...itens.map((item) => elemento('li', {}, item)))];
}

export function resultadoValidacao({ pontuacao, situacao, dados }) {
    return elemento('section', { class: 'painel resultado-validacao', 'aria-label': 'Avaliação pedagógica' },
        elemento('h2', {}, 'Avaliação pedagógica'),
        elemento('p', {}, pontuacao + '/100 · ' + situacao + ' · Feedback formativo, sem nota acadêmica.'),
        elemento('p', {}, dados.resumo),
        ...grupo('Critérios', dados.criterios.map(({ id, pontuacao, observacao }) =>
            id.replaceAll('-', ' ') + ' (' + pontuacao + '/100) — ' + observacao)),
        ...grupo('Pontos positivos', dados.pontosPositivos),
        ...grupo('Pontos de melhoria', dados.pontosMelhoria.map(({ trecho, problema, orientacao }) =>
            [trecho, problema, orientacao].filter(Boolean).join(' — '))),
        ...grupo('Perguntas norteadoras', dados.perguntasNorteadoras),
        ...grupo('Análise da escrita', dados.analiseTextual.map(({ categoria, trecho, explicacao, orientacao }) =>
            [categoria, trecho, explicacao, orientacao].filter(Boolean).join(' — '))),
        elemento('p', { class: 'texto-secundario' }, 'A análise da escrita oferece orientações de revisão e não comprova autoria.'));
}
