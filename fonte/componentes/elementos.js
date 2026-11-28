export function elemento(tipo, atributos = {}, ...filhos) {
    const no = document.createElement(tipo);
    for (const [nome, valor] of Object.entries(atributos)) {
        no.setAttribute(nome, valor);
    }
    no.append(...filhos);
    return no;
}

export function botao(texto, acao, atributos = {}) {
    const controle = elemento('button', { type: 'button', ...atributos }, texto);
    controle.addEventListener('click', acao);
    return controle;
}

export function linkExterno(texto, url) {
    return elemento('a', { href: url, target: '_blank', rel: 'noopener noreferrer' }, texto);
}
