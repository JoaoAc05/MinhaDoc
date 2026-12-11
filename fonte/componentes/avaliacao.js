import { identificarConteudo, LIMITE_CONTEUDO_AVALIACAO, VERSAO_CRITERIOS } from '../../compartilhado/contrato.js';
import { configuracaoValidacao, criarIntervalo, montarConsulta, solicitarAvaliacao } from '../servicos/validacao.js';
import { botao, elemento } from './elementos.js';
import { resultadoValidacao } from './resultado-validacao.js';
import { dialogoValidacao } from './turnstile.js';

function temConteudo(conteudo) {
    if (typeof conteudo === 'string') return Boolean(conteudo.trim());
    return conteudo.some((item) => typeof item === 'string' ? item.trim()
        : Object.values(item).some((valor) => valor.trim()));
}

function formatarTempo(segundos) {
    return Math.floor(segundos / 60) + ':' + String(segundos % 60).padStart(2, '0');
}

export function criarAvaliador(obterProjeto, salvar, { endereco, chaveSite } = configuracaoValidacao, obterChave = () => '') {
    const configurado = Boolean(endereco && chaveSite);
    const intervalo = criarIntervalo();
    const mensagens = new Map();
    let tela;
    let pendente;
    let encerrado = false;
    const timer = configurado ? window.setInterval(() => tela?.exibir(), 1000) : null;

    async function solicitar(projeto, consulta, token, chave) {
        if (encerrado || pendente || obterProjeto() !== projeto) return;
        pendente = { projeto, id: consulta.identificadorSecao };
        mensagens.delete(consulta.identificadorSecao);
        tela?.exibir();

        async function executar(trava) {
            if (!trava) return;
            const reserva = chave ? undefined : intervalo.reservar();
            if (reserva === null) return;
            const { avaliacao, erro, liberarIntervalo } = await solicitarAvaliacao(endereco, consulta, token, chave);
            if (liberarIntervalo && reserva !== undefined) intervalo.liberar(reserva);
            if (encerrado || obterProjeto() !== projeto) return;
            if (erro) mensagens.set(consulta.identificadorSecao, erro);
            if (avaliacao) {
                projeto.validacoes[consulta.identificadorSecao] = avaliacao;
                salvar();
            }
        }

        try {
            if (navigator.locks) await navigator.locks.request('minhadoc.avaliacao', { ifAvailable: true }, executar);
            else await executar(true);
        } catch {
            mensagens.set(consulta.identificadorSecao, 'Não foi possível concluir a avaliação. Seu texto e o feedback anterior foram preservados.');
        } finally {
            pendente = undefined;
            tela?.atualizar();
        }
    }

    function fecharTela() {
        tela?.limpar();
        tela = undefined;
    }

    function montar(secao) {
        fecharTela();
        const projeto = obterProjeto();
        const id = secao.identificador;
        const estado = elemento('p', { class: 'estado-secao texto-secundario', role: 'status' });
        const aviso = elemento('p', { class: 'texto-secundario', role: 'status' });
        const tempo = elemento('p', { class: 'texto-secundario' });
        const feedback = elemento('div');
        let chave;
        const descricaoChave = elemento('p');
        const dialogo = dialogoValidacao(chaveSite, (token) => {
            void solicitar(projeto, montarConsulta(projeto, secao), token, chave);
        }, { descricao: descricaoChave });
        const validar = botao('Validar', () => {
            chave = obterChave();
            descricaoChave.textContent = chave ? 'Será usada sua chave Gemini.' : 'Será usada a chave institucional.';
            void dialogo.abrir();
        }, { disabled: '' });
        let atual = false;
        let verificando = false;
        let vazio;
        let extenso;
        let ultimaAvaliacao;
        let revisao = 0;

        function exibir() {
            const segundos = configurado && !obterChave() ? intervalo.restante() : 0;
            const mensagem = mensagens.get(id);
            const emAvaliacao = pendente?.projeto === projeto && pendente.id === id;
            const avaliacao = emAvaliacao ? undefined : projeto.validacoes[id];
            const descricao = emAvaliacao ? 'Avaliação em andamento…'
                : avaliacao && !verificando ? (atual ? 'Avaliado' : 'Avaliação desatualizada')
                    : (vazio ? 'Seção vazia' : 'Não validado');
            const textoAviso = mensagem ?? '';
            if (estado.textContent !== descricao) estado.textContent = descricao;
            if (aviso.textContent !== textoAviso) aviso.textContent = textoAviso;
            const espera = segundos > 0 ? 'Próxima consulta em ' + formatarTempo(segundos) : '';
            if (tempo.textContent !== espera) tempo.textContent = espera;
            validar.disabled = !configurado || vazio || extenso || Boolean(pendente) || segundos > 0 || atual || verificando;
            if (ultimaAvaliacao !== avaliacao) {
                feedback.replaceChildren(...(avaliacao ? [resultadoValidacao(avaliacao)] : []));
                ultimaAvaliacao = avaliacao;
            }
        }

        const ajuda = elemento('p', { class: 'texto-secundario' });
        function atualizar() {
            const consulta = montarConsulta(projeto, secao);
            const avaliacao = projeto.validacoes[id];
            const rodada = ++revisao;
            vazio = !temConteudo(consulta.conteudo);
            extenso = JSON.stringify(consulta.conteudo).length > LIMITE_CONTEUDO_AVALIACAO;
            ajuda.textContent = !configurado ? 'Avaliação por IA indisponível nesta instalação.'
                : extenso ? 'O conteúdo excede o limite para uma avaliação.' : '';
            atual = false;
            verificando = avaliacao?.versaoCriterios === VERSAO_CRITERIOS;
            if (verificando) {
                void identificarConteudo(consulta).then((hash) => {
                    if (rodada !== revisao) return;
                    atual = hash === avaliacao.identificadorConteudo;
                }).catch(() => {}).finally(() => {
                    if (rodada !== revisao) return;
                    verificando = false;
                    exibir();
                });
            }
            exibir();
        }

        const bloco = elemento('div', { class: 'bloco-validacao' },
            estado, elemento('div', { class: 'validacao' }, validar, tempo, ajuda), aviso, dialogo.janela, feedback);
        dialogo.janela.addEventListener('close', () => validar.focus());
        tela = { exibir, atualizar, limpar: dialogo.limpar };
        atualizar();
        return bloco;
    }

    return {
        montar, fecharTela,
        atualizar: () => tela?.atualizar(),
        reiniciar: () => { mensagens.clear(); fecharTela(); },
        encerrar() {
            encerrado = true;
            fecharTela();
            if (timer !== null) window.clearInterval(timer);
        },
    };
}
