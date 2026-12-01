import { elemento } from './elementos.js';
import { modalInformativo } from './modal-informativo.js';
import { enderecoVideo, reprodutorVideo } from './reprodutor-video.js';
import { secoes } from '../secoes/indice.js';
import { VIDEO_DEMONSTRACAO } from '../secoes/videos-documentacao.js';
import { rotaSecao } from '../rotas.js';

function mostrarMaterial(secao, demonstracao) {
    const principal = secoes.find(({ identificador }) => identificador === secao.secaoPrincipal);
    const idProprio = secao.video?.identificadorYoutube;
    if (enderecoVideo(idProprio)) return [reprodutorVideo({ titulo: secao.titulo, video: secao.video })];
    if (enderecoVideo(demonstracao)) {
        if (enderecoVideo(principal?.video?.identificadorYoutube)) return [reprodutorVideo(principal)];
        return [
            elemento('p', { class: 'texto-secundario' }, 'Vídeo de demonstração do player.'),
            reprodutorVideo({ titulo: 'Demonstração do player', video: { identificadorYoutube: demonstracao } }),
        ];
    }
    if (secao.video) return [reprodutorVideo({ titulo: secao.titulo, video: secao.video })];
    if (!principal?.video) return null;
    return [elemento('p', { class: 'texto-secundario' }, 'O vídeo deste assunto fica em ',
        elemento('a', { href: rotaSecao(principal.identificador) }, principal.titulo), '.')];
}

export function apoioDocumentacao(secao, demonstracao = VIDEO_DEMONSTRACAO) {
    const titulo = elemento('h2', { id: 'titulo-apoio' }, 'Apoio à seção');
    const atributos = { class: 'painel apoio-documentacao', 'aria-labelledby': 'titulo-apoio' };
    const material = mostrarMaterial(secao, demonstracao);
    const video = material ? [elemento('div', { class: 'material-apoio' },
        elemento('h3', {}, 'Vídeo de apoio'), ...material)] : [];

    if (!secao.orientacao) {
        return elemento('aside', atributos, titulo, elemento('p', {},
            'Use o título combinado com o mentor. Inclua todos os integrantes da equipe e confira os nomes antes de avançar.'),
            ...video);
    }

    const { abrir, janela } = modalInformativo(secao);
    return elemento('aside', atributos, titulo,
        elemento('p', { class: 'orientacao-principal' }, secao.orientacao),
        ...video,
        abrir, janela);
}
