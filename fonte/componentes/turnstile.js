import { ACAO_TURNSTILE } from '../../compartilhado/contrato.js';
import { botao, elemento } from './elementos.js';

let carregamento;

function carregarTurnstile() {
    if (window.turnstile) return Promise.resolve(window.turnstile);
    carregamento ??= new Promise((resolver, rejeitar) => {
        const script = elemento('script', {
            src: 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit',
            async: '',
        });
        const falhar = () => {
            window.clearTimeout(prazo);
            script.remove();
            carregamento = undefined;
            rejeitar(new Error('Verificação indisponível.'));
        };
        const prazo = window.setTimeout(falhar, 10_000);
        script.addEventListener('load', () => {
            if (!window.turnstile) return falhar();
            window.clearTimeout(prazo);
            resolver(window.turnstile);
        });
        script.addEventListener('error', falhar);
        document.head.append(script);
    });
    return carregamento;
}

export function dialogoValidacao(chaveSite, enviar, {
    titulo = 'Enviar texto ao Gemini', rotulo = 'Enviar para avaliação', descricao = '',
    textoEnvio = 'Serão enviados ao Gemini o título, a etapa e o conteúdo deste tópico. No plano gratuito, o Google pode usar esse conteúdo para melhorar seus produtos. Retire dados pessoais ou sigilosos antes de enviar.',
} = {}) {
    let token;
    let widget;
    let api;
    const recipiente = elemento('div');
    const aviso = elemento('p', { class: 'aviso-dialogo', role: 'status' });
    const confirmar = botao(rotulo, () => {
        const verificado = token;
        limpar();
        janela.close();
        if (verificado) enviar(verificado);
    }, { disabled: '' });
    const cancelar = botao('Cancelar', () => janela.close(), { autofocus: '' });
    const janela = elemento('dialog', { 'aria-labelledby': 'titulo-envio-validacao' },
        elemento('h2', { id: 'titulo-envio-validacao' }, titulo),
        elemento('p', {}, textoEnvio), descricao,
        recipiente, aviso, elemento('div', { class: 'validacao' }, cancelar, confirmar));

    function limpar() {
        if (widget !== undefined) api.remove(widget);
        widget = undefined;
        token = undefined;
        confirmar.disabled = true;
    }

    function falha() {
        token = undefined;
        confirmar.disabled = true;
        aviso.textContent = 'A verificação está indisponível. Feche esta janela e tente novamente.';
    }

    async function abrir() {
        janela.showModal();
        aviso.textContent = 'Carregando a verificação…';
        try {
            api = await carregarTurnstile();
            if (!janela.isConnected || !janela.open) return;
            widget = api.render(recipiente, {
                sitekey: chaveSite,
                action: ACAO_TURNSTILE,
                callback(verificado) {
                    token = verificado;
                    aviso.textContent = '';
                    confirmar.disabled = false;
                },
                'error-callback': falha,
                'expired-callback': () => {
                    token = undefined;
                    confirmar.disabled = true;
                    aviso.textContent = 'A verificação expirou. Aguarde a renovação ou abra a janela novamente.';
                },
            });
        } catch {
            falha();
        }
    }
    janela.addEventListener('close', limpar);
    return { janela, abrir, limpar };
}
