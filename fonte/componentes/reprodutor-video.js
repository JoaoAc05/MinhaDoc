import { elemento } from './elementos.js';

export function enderecoVideo(identificador) {
    if (typeof identificador !== 'string' || !/^[A-Za-z0-9_-]{11}$/.test(identificador)) return null;
    return 'https://www.youtube-nocookie.com/embed/' + identificador;
}

export function reprodutorVideo(secao) {
    if (secao.secaoPrincipal) {
        return elemento('p', { class: 'texto-secundario' }, 'Vídeo relacionado na seção ',
            elemento('a', { href: '#/documentacao/' + secao.secaoPrincipal }, 'principal'), '.');
    }
    if (!secao.video) return null;
    const endereco = enderecoVideo(secao.video.identificadorYoutube);
    if (!endereco) return elemento('p', { class: 'texto-secundario' }, 'Vídeo desta seção em preparação.');
    return elemento('iframe', {
        class: 'video',
        src: endereco,
        title: 'Vídeo de orientação · ' + secao.titulo,
        loading: 'lazy',
        referrerpolicy: 'strict-origin-when-cross-origin',
        allowfullscreen: '',
    });
}
