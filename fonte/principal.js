import { atualizarPreenchimento, cabecalho, menuLateral, painelLateral } from './componentes/navegacao.js';
import { controlesPaineis } from './componentes/paineis.js';
import { listaNavegacao } from './componentes/navegacao-local.js';
import { controlesArquivos } from './componentes/arquivos-projeto.js';
import { elemento } from './componentes/elementos.js';
import { mostrarDocumentacao } from './paginas/documentacao.js';
import { mostrarLeitura } from './paginas/auxiliares.js';
import { mostrarConfiguracao } from './paginas/configuracao.js';
import { criarAvaliador } from './componentes/avaliacao.js';
import { pedirSenha } from './componentes/senha-backup.js';
import { criarNotificacao } from './componentes/notificacao.js';
import { criarProjeto } from './estado/projeto.js';
import { resolverRota } from './rotas.js';
import { armazenamentoProjeto, CHAVE_PROJETO, MENSAGENS } from './servicos/armazenamento.js';
import { exportarProjeto, importarBackup } from './servicos/arquivos-projeto.js';
import { desbloquearChave, protegerChave } from './servicos/chave-backup.js';
import { configuracaoValidacao } from './servicos/validacao.js';

const MODELO_VAZIO = JSON.stringify(criarProjeto());
const CHAVE_ULTIMO_BACKUP = 'minhadoc.ultimo-backup';

export function iniciarAplicacao(raiz, configuracao = configuracaoValidacao) {
    const armazenamento = armazenamentoProjeto();
    let projeto = armazenamento.carregar();
    let selecaoArquivo = 0;
    let chaveGemini = '';
    const obterChave = () => chaveGemini;
    const { painel, informar, ocultar } = criarNotificacao();
    const avaliador = criarAvaliador(() => projeto, gravarProjeto, configuracao, obterChave, informar);
    const preferenciasPaineis = {};
    const capitulos = new Map();
    let limparPaineis;

    function mostrarEstado(estado) {
        const aviso = raiz.querySelector('.estado-armazenamento');
        const texto = MENSAGENS[estado];
        if (aviso && aviso.textContent !== texto) aviso.textContent = texto;
    }

    function gravarProjeto() {
        mostrarEstado(armazenamento.salvar(projeto));
    }

    function gravarEdicao(evento) {
        if (!evento.target.closest('.documentacao')) return;
        gravarProjeto();
        atualizarPreenchimento(raiz, projeto.conteudos);
        avaliador.atualizar();
    }

    async function importar(arquivo) {
        const selecao = ++selecaoArquivo;
        informar('Verificando o arquivo…');
        let backup;
        try {
            backup = await importarBackup(arquivo);
        } catch (erro) {
            if (selecao === selecaoArquivo) informar(erro.message, 'erro');
            return;
        }
        if (selecao !== selecaoArquivo) return;
        const { projeto: importado, chaveProtegida } = backup;
        const estado = armazenamento.obterEstado();
        const temProjeto = JSON.stringify(projeto) !== MODELO_VAZIO
            || ['restaurado', 'invalido', 'conflito', 'indisponivel'].includes(estado);
        if (temProjeto && !window.confirm('Substituir o projeto atual pelo conteúdo deste arquivo?')) {
            informar('Importação cancelada.');
            return;
        }
        const chaveImportada = chaveProtegida
            ? await pedirSenha({ executar: (senha) => desbloquearChave(chaveProtegida, senha) }) : undefined;
        if (selecao !== selecaoArquivo) return;
        const resultado = armazenamento.salvar(importado, { substituir: temProjeto });
        mostrarEstado(resultado);
        if (resultado !== 'salvo') {
            informar('A importação não foi concluída. O projeto atual foi preservado.', 'erro');
            return;
        }
        projeto = importado;
        if (chaveImportada) chaveGemini = chaveImportada;
        avaliador.reiniciar();
        exibir();
        informar(chaveImportada ? 'Projeto importado e chave configurada nesta sessão.'
            : 'Projeto importado e salvo neste navegador.', 'sucesso');
        raiz.querySelector('.acoes-arquivos button')?.focus();
    }

    function textoUltimoBackup() {
        try {
            const data = new Date(window.localStorage.getItem(CHAVE_ULTIMO_BACKUP) ?? '');
            if (Number.isFinite(data.getTime())) return 'Última exportação neste navegador: ' + data.toLocaleString('pt-BR');
        } catch { /* A data é opcional quando o armazenamento está indisponível. */ }
        return 'Nenhuma exportação registrada neste navegador.';
    }

    async function exportar(incluirChave = false) {
        const chave = chaveGemini;
        const projetoExportado = projeto;
        try {
            const protegida = incluirChave && chave
                ? await pedirSenha({ exportando: true, executar: (senha) => protegerChave(chave, senha) }) : undefined;
            if (incluirChave && !protegida) return;
            exportarProjeto(projetoExportado, protegida);
            try { window.localStorage.setItem(CHAVE_ULTIMO_BACKUP, new Date().toISOString()); } catch { /* Download já iniciado. */ }
            const data = raiz.querySelector('.ultimo-backup');
            if (data) data.textContent = textoUltimoBackup();
            informar('Backup JSON preparado para download.', 'sucesso');
        } catch {
            informar('Não foi possível preparar o backup JSON.', 'erro');
        }
    }

    function limparDados() {
        if (!window.confirm('Apagar o projeto e as avaliações salvas neste navegador?')) return;
        try {
            projeto = armazenamento.limpar();
        } catch {
            informar('Não foi possível limpar o projeto deste navegador.', 'erro');
            return;
        }
        try { window.localStorage.removeItem(CHAVE_ULTIMO_BACKUP); } catch { /* Metadado opcional. */ }
        selecaoArquivo++;
        chaveGemini = '';
        avaliador.reiniciar();
        exibir(true);
        informar('Projeto e avaliações locais apagados.', 'sucesso');
    }

    function exibir(moverFoco = false) {
        const rolagemSumario = raiz.querySelector('.lateral nav')?.scrollTop ?? 0;
        const rota = resolverRota(window.location.hash);
        limparPaineis?.();
        limparPaineis = undefined;
        avaliador.fecharTela();
        const arquivos = { importar, exportar, estado: MENSAGENS[armazenamento.obterEstado()] };
        const pagina = rota.configuracao ? mostrarConfiguracao({
            obterChave, definirChave: (chave) => { chaveGemini = chave; }, configuracao, arquivos, informar,
            limpar: limparDados, ultimoBackup: elemento('p', { class: 'ultimo-backup' }, textoUltimoBackup()),
        }) : rota.secao
            ? mostrarDocumentacao(rota.secao, projeto, avaliador)
            : mostrarLeitura(rota.pagina);
        const principal = elemento('main', { id: 'conteudo' }, pagina);
        const atalho = elemento('a', { class: 'atalho', href: '#conteudo' }, 'Ir para o conteúdo');
        atalho.addEventListener('click', (evento) => {
            evento.preventDefault();
            principal.querySelector('h1').focus();
        });

        const lateral = rota.configuracao ? undefined : rota.grupo
            ? painelLateral(rota.grupo.titulo, listaNavegacao(rota.grupo.paginas, rota.grupo.rota, rota.pagina))
            : rota.secao ? menuLateral(rota.secao, controlesArquivos({ ...arquivos, exportar: () => exportar() }),
                projeto.conteudos, capitulos) : undefined;
        const classe = rota.grupo ? 'estrutura estrutura-guia'
            : rota.secao ? 'estrutura estrutura-documentacao' : 'estrutura estrutura-leitura';
        const estrutura = elemento('div', { class: classe }, ...(lateral ? [lateral] : []), principal);
        if (lateral) {
            const apoio = pagina.querySelector('.apoio-documentacao');
            const { controles, limpar } = controlesPaineis(estrutura, lateral, apoio, preferenciasPaineis,
                Boolean(pagina.querySelector('#titulo-editor')));
            estrutura.prepend(controles);
            limparPaineis = limpar;
        }
        raiz.replaceChildren(atalho, cabecalho(rota),
            estrutura, elemento('footer', {}, 'MinhaDoc 0.8 · Análise e Desenvolvimento de Sistemas'), painel);
        const sumario = lateral?.querySelector('nav');
        if (sumario) sumario.scrollTop = rolagemSumario;
        const ativo = sumario?.querySelector('[aria-current]');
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
        limparPaineis?.();
        ocultar();
        chaveGemini = '';
        avaliador.encerrar();
        raiz.removeEventListener('input', gravarEdicao);
        raiz.removeEventListener('projetoalterado', gravarEdicao);
        window.removeEventListener('storage', sincronizarAviso);
        window.removeEventListener('hashchange', navegar);
    };
}

const raiz = document.querySelector('#aplicacao');
if (raiz) iniciarAplicacao(raiz);
