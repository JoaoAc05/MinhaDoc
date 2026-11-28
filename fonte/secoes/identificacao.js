import { campo, editorLista, vincular } from '../componentes/editores.js';
import { elemento } from '../componentes/elementos.js';
import { LIMITE_CAMPO } from '../estado/limites.js';

export function mostrarIdentificacao(dados) {
    const campos = [
        ['titulo', 'Título'],
        ['subtitulo', 'Subtítulo (opcional)'],
        ['mentor', 'Orientador ou mentor'],
        ['nomeSistema', 'Nome do sistema'],
        ['etapa', 'Etapa'],
        ['ano', 'Ano'],
        ['cidade', 'Cidade'],
    ];
    const controles = campos.map(([chave, rotulo]) => {
        const controle = chave === 'etapa'
            ? elemento('select', {}, ...['', 'I', 'II', 'III', 'IV'].map((etapa) =>
                elemento('option', { value: etapa }, etapa || 'Selecionar etapa')))
            : elemento('input', {
                type: 'text', maxlength: LIMITE_CAMPO, ...(chave === 'ano' ? { inputmode: 'numeric' } : {}),
            });
        return campo(rotulo, vincular(controle, dados[chave], (valor) => { dados[chave] = valor; }));
    });
    return elemento('section', { class: 'painel identificacao', 'aria-label': 'Dados do projeto' },
        ...controles.slice(0, 2),
        elemento('fieldset', {}, elemento('legend', {}, 'Integrantes'), editorLista(dados.integrantes, 'integrante')),
        controles[2],
        elemento('fieldset', {},
            elemento('legend', {}, 'Dados complementares (opcionais)'),
            elemento('div', { class: 'grade-campos' }, ...controles.slice(3))));
}
