import { topicos } from '../secoes/indice.js';

export function criarProjeto() {
    return {
        identificacao: {
            titulo: '',
            subtitulo: '',
            integrantes: [],
            mentor: '',
            nomeSistema: '',
            etapa: '',
            ano: '',
            cidade: 'Sinop - MT',
        },
        conteudos: Object.fromEntries(
            topicos.filter(({ tipo }) => tipo !== 'orientacao')
                .map(({ identificador, tipo }) => [identificador, tipo === 'texto' ? '' : []]),
        ),
        validacoes: {},
    };
}
