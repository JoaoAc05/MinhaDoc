import { cabecalho, menuLateral, painelLateral } from './componentes/navegacao.js';
import { listaNavegacao } from './componentes/navegacao-local.js';
import { controlesArquivos } from './componentes/arquivos-projeto.js';
import { elemento } from './componentes/elementos.js';
import { mostrarDocumentacao } from './paginas/documentacao.js';
import { mostrarLeitura } from './paginas/auxiliares.js';
import { criarAvaliador } from './componentes/avaliacao.js';
import { criarProjeto } from './estado/projeto.js';
import { resolverRota } from './rotas.js';
import { armazenamentoProjeto, CHAVE_PROJETO, MENSAGENS } from './servicos/armazenamento.js';
import { exportarProjeto, importarProjeto } from './servicos/arquivos-projeto.js';

const MODELO_VAZIO = JSON.stringify(criarProjeto());

export function iniciarAplicacao(raiz, configuracao) {
    const armazenamento = armazenamentoProjeto();
    let projeto = armazenamento.carregar();
    let mensagem = '';
    let selecaoArquivo = 0;
    const avaliador = criarAvaliador(() => projeto, gravarProjeto, configuracao);

    function informar(texto) {
        mensagem = texto;
        const aviso = raiz.querySelector('.mensagem-arquivos');
        if (aviso) aviso.textContent = texto;
    }

    function mostrarEstado(estado) {
        const aviso = raiz.querySelector('.estado-armazenamento');
        const texto = MENSAGENS[estado];
        if (aviso && aviso.textContent !== texto) aviso.textContent = texto;
    }

    function gravarProjeto() {
        mostrarEstado(armazenamento.salvar(projeto));
    }

    function gravarEdicao(evento) {
        if (!evento.target.closest('main')) return;
        gravarProjeto();
        avaliador.atualizar();
    }

    async function importar(arquivo) {
        const selecao = ++selecaoArquivo;
        informar('Verificando o arquivo…');
        let importado;
        try {
            importado = await importarProjeto(arquivo);
        } catch (erro) {
            if (selecao === selecaoArquivo) informar(erro.message);
            return;
        }
        if (selecao !== selecaoArquivo) return;
        const estado = armazenamento.obterEstado();
        const temProjeto = JSON.stringify(projeto) !== MODELO_VAZIO
            || ['restaurado', 'invalido', 'conflito', 'indisponivel'].includes(estado);
        if (temProjeto && !window.confirm('Substituir o projeto atual pelo conteúdo deste arquivo?')) {
            informar('Importação cancelada.');
            return;
        }
        const resultado = armazenamento.salvar(importado, { substituir: temProjeto });
        mostrarEstado(resultado);
        if (resultado !== 'salvo') {
            informar('A importação não foi concluída. O projeto atual foi preservado.');
            return;
        }
        projeto = importado;
        avaliador.reiniciar();
        mensagem = 'Projeto importado e salvo neste navegador.';
        exibir();
        raiz.querySelector('.acoes-arquivos button')?.focus();
    }

    function exportar() {
        try {
            exportarProjeto(projeto);
            informar('Backup JSON preparado para download.');
        } catch {
            informar('Não foi possível preparar o backup JSON.');
        }
    }

    function exibir(moverFoco = false) {
        const rolagemSumario = raiz.querySelector('.lateral nav')?.scrollTop ?? 0;
        const rota = resolverRota(window.location.hash);
        avaliador.fecharTela();
        const pagina = rota.secao
            ? mostrarDocumentacao(rota.secao, projeto, avaliador)
            : mostrarLeitura(rota.pagina);
        const principal = elemento('main', { id: 'conteudo' }, pagina);
        const atalho = elemento('a', { class: 'atalho', href: '#conteudo' }, 'Ir para o conteúdo');
        atalho.addEventListener('click', (evento) => {
            evento.preventDefault();
            principal.querySelector('h1').focus();
        });

        const lateral = rota.grupo
            ? painelLateral(rota.grupo.titulo, listaNavegacao(rota.grupo.paginas, rota.grupo.rota, rota.pagina))
            : menuLateral(rota.secao, controlesArquivos({
                importar, exportar, mensagem, estado: MENSAGENS[armazenamento.obterEstado()],
            }));
        const estrutura = rota.grupo ? 'estrutura estrutura-guia'
            : rota.secao ? 'estrutura' : 'estrutura estrutura-leitura';
        raiz.replaceChildren(atalho, cabecalho(rota),
            elemento('div', { class: estrutura }, lateral, principal),
            elemento('footer', {}, 'MinhaDoc 0.5 · Análise e Desenvolvimento de Sistemas'));
        const sumario = lateral.querySelector('nav');
        sumario.scrollTop = rolagemSumario;
        const ativo = sumario.querySelector('[aria-current]');
        if (ativo && ativo.getBoundingClientRect().bottom > sumario.getBoundingClientRect().bottom) {
            sumario.scrollTop += ativo.getBoundingClientRect().bottom - sumario.getBoundingClientRect().bottom;
        }
        if (ativo && ativo.getBoundingClientRect().top < sumario.getBoundingClientRect().top) {
            sumario.scrollTop -= sumario.getBoundingClientRect().top - ativo.getBoundingClientRect().top;
        }
        //document.title = pagina.querySelector('h1').textContent + ' · MinhaDoc';
        
        if (moverFoco) {
            window.scrollTo(0, 0);
            principal.querySelector('h1').focus();
        }
    }

    function navegar() { exibir(true); }
    function sincronizarAviso(evento) {
        if (evento.key === CHAVE_PROJETO || evento.key === null) {
            mostrarEstado(armazenamento.verificarAlteracao(evento.newValue));
        }
    }

    raiz.addEventListener('input', gravarEdicao);
    raiz.addEventListener('projetoalterado', gravarEdicao);
    window.addEventListener('storage', sincronizarAviso);
    window.addEventListener('hashchange', navegar);
    exibir();
    return () => {
        selecaoArquivo++;
        avaliador.encerrar();
        raiz.removeEventListener('input', gravarEdicao);
        raiz.removeEventListener('projetoalterado', gravarEdicao);
        window.removeEventListener('storage', sincronizarAviso);
        window.removeEventListener('hashchange', navegar);
    };
}

const raiz = document.querySelector('#aplicacao');
if (raiz) iniciarAplicacao(raiz);
