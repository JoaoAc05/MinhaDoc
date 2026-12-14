import { botao, elemento } from './elementos.js';
import { icone } from './icones.js';

export function controlesPaineis(estrutura, lateral, apoio, preferencias, temEditor) {
    const consultas = [];
    let limparConcentracao;
    const controles = elemento('div', { class: 'controles-paineis', role: 'group', 'aria-label': 'Painéis da página' });
    if (lateral) controles.append(controlar(lateral, 'sumario', apoio ? 'Sumário' : 'Navegação', apoio ? '1100px' : '768px'));
    if (apoio) controles.append(controlar(apoio, 'apoio', 'Apoio', '1300px'));

    if (temEditor) {
        const concentrar = botao('Concentração', () => {
            const recolher = consultas.some(({ alvo }) => !alvo.hidden);
            for (const { mudar } of consultas) mudar(!recolher);
            atualizarConcentracao();
        }, { class: 'com-icone botao-terciario', 'aria-pressed': 'false' });
        function atualizarConcentracao() {
            concentrar.setAttribute('aria-pressed', String(consultas.every(({ alvo }) => alvo.hidden)));
        }
        for (const { controle } of consultas) controle.addEventListener('click', atualizarConcentracao);
        for (const { media } of consultas) media?.addEventListener('change', atualizarConcentracao);
        limparConcentracao = () => {
            for (const { media } of consultas) media?.removeEventListener('change', atualizarConcentracao);
        };
        controles.append(concentrar);
        atualizarConcentracao();
        concentrar.prepend(icone('foco'));
    }

    function controlar(alvo, nome, rotulo, largura) {
        const media = window.matchMedia?.('(min-width: ' + largura + ')');
        const chave = apoio ? nome : 'guia';
        alvo.id = 'painel-' + nome;
        const controle = botao(rotulo, () => mudar(alvo.hidden), {
            class: 'com-icone botao-terciario', 'aria-controls': alvo.id,
        });
        controle.prepend(icone(nome));
        function exibir(aberto) {
            alvo.hidden = !aberto;
            controle.setAttribute('aria-expanded', String(aberto));
            estrutura.toggleAttribute('data-' + nome + '-aberto', aberto);
        }
        function ajustar() {
            if (alvo.contains(document.activeElement)) return;
            exibir(preferencias[chave] ?? media?.matches ?? true);
        }
        function mudar(aberto) {
            preferencias[chave] = aberto;
            exibir(aberto);
        }
        media?.addEventListener('change', ajustar);
        ajustar();
        consultas.push({ alvo, controle, mudar, media, remover: () => media?.removeEventListener('change', ajustar) });
        return controle;
    }
    return { controles, limpar() {
        limparConcentracao?.();
        consultas.forEach(({ remover }) => remover());
    } };
}
