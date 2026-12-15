import { elemento } from './elementos.js';
import { modalInformativo } from './modal-informativo.js';
import { enderecoVideo, reprodutorVideo } from './reprodutor-video.js';
import { VIDEO_DEMONSTRACAO, VIDEOS_DOCUMENTACAO } from '../secoes/videos-documentacao.js';

function mostrarMaterial(secao, videos) {
    const configurado = videos[secao.identificador];
    // Entradas ainda sem gravação usam o vídeo provisório.
    const identificadorYoutube = configurado === null ? VIDEO_DEMONSTRACAO : configurado;
    if (!enderecoVideo(identificadorYoutube)) return null;
    const demonstracao = identificadorYoutube === VIDEO_DEMONSTRACAO
        ? [elemento('p', { class: 'texto-secundario' }, 'Vídeo de demonstração do player.')] : [];
    return [...demonstracao, reprodutorVideo({ titulo: secao.titulo, video: { identificadorYoutube } })];
}

export function apoioDocumentacao(secao, videos = VIDEOS_DOCUMENTACAO) {
    const titulo = elemento('h2', { id: 'titulo-apoio' }, 'Apoio à seção');
    const atributos = { class: 'painel apoio-documentacao', 'aria-labelledby': 'titulo-apoio' };
    const material = mostrarMaterial(secao, videos);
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
