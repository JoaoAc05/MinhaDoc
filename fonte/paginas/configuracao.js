import { chaveGeminiValida, LIMITE_CHAVE_GEMINI } from '../../compartilhado/contrato.js';
import { controlesArquivos } from '../componentes/arquivos-projeto.js';
import { botao, elemento, linkExterno } from '../componentes/elementos.js';
import { dialogoValidacao } from '../componentes/turnstile.js';
import { icone } from '../componentes/icones.js';
import { testarConexao } from '../servicos/validacao.js';

export function mostrarConfiguracao({ obterChave, definirChave, configuracao, arquivos, limpar, ultimoBackup, informar }) {
    const campo = elemento('input', { id: 'chave-gemini', type: 'password', maxlength: String(LIMITE_CHAVE_GEMINI),
        autocomplete: 'off', placeholder: 'Cole sua chave Gemini' });
    const estado = elemento('p', { role: 'status' });
    const { endereco, chaveSite } = configuracao;
    let testando = false;
    const dialogo = dialogoValidacao(chaveSite, async (token) => {
        const chave = obterChave();
        if (!chave) return;
        testando = true;
        informar('Testando conexão…');
        atualizar();
        try {
            const { erro } = await testarConexao(endereco, chave, token);
            if (erro) informar(erro, 'erro');
            else informar('Conexão com o Gemini confirmada.', 'sucesso');
        } catch {
            informar('Não foi possível testar a conexão. Tente novamente mais tarde.', 'erro');
        } finally {
            testando = false;
            atualizar();
        }
    }, { titulo: 'Testar conexão com o Gemini', rotulo: 'Testar conexão',
        textoEnvio: 'O teste usa sua chave e envia uma mensagem fixa ao Gemini. Ele pode consumir cota e gerar cobrança conforme seu plano.' });
    const salvar = botao('Usar minha chave', () => {
        if (obterChave()) return;
        const chave = campo.value.trim();
        if (!chaveGeminiValida(chave)) {
            informar('Cole somente o valor da chave gerada no Google AI Studio.', 'erro');
            campo.focus();
            return;
        }
        definirChave(chave);
        campo.value = '';
        informar('Chave cadastrada nesta sessão. Use o teste de conexão para verificar o acesso ao Gemini.', 'sucesso');
        atualizar();
        remover.focus();
    }, { class: 'botao-primario' });
    const remover = botao('Remover chave', () => {
        definirChave('');
        campo.value = '';
        informar('Chave removida.', 'sucesso');
        atualizar();
        campo.focus();
    }, { class: 'botao-destrutivo' });
    const testar = botao('Testar conexão com o Gemini', dialogo.abrir, { class: 'com-icone' });
    testar.prepend(icone('teste'));
    dialogo.janela.addEventListener('close', () => testar.focus());
    const incluir = elemento('input', { type: 'checkbox' });

    function atualizar() {
        const propria = Boolean(obterChave());
        estado.textContent = propria ? 'Usando chave própria nesta sessão.' : 'Usando a chave institucional.';
        salvar.hidden = propria;
        salvar.disabled = testando || propria;
        campo.disabled = propria;
        remover.disabled = testando || !propria;
        testar.disabled = testando || !propria || !endereco || !chaveSite;
        incluir.disabled = !propria;
        if (!propria) incluir.checked = false;
    }
    atualizar();

    const avancado = elemento('details', { class: 'configuracao-avancada' },
        elemento('summary', { class: 'resumo-expansivel' }, icone('baixo'), 'Configurar chave própria'),
        elemento('div', {},
            elemento('p', {}, 'A chave fica em memória até recarregar ou fechar a página. Com chave própria, o intervalo de cinco minutos não se aplica. A cota e a cobrança seguem o seu projeto no Google.'),
            elemento('label', { for: campo.id }, 'Minha chave do Gemini'), campo,
            elemento('div', { class: 'validacao' }, salvar, remover),
            elemento('p', {}, 'Abra o ', linkExterno('Google AI Studio', 'https://aistudio.google.com/apikey'),
                ', selecione ou crie um projeto, gere uma chave da API e cole-a no campo acima.')));

    return elemento('article', { class: 'painel-configuracao' },
        elemento('h1', { tabindex: '-1' }, 'Configuração'),
        elemento('section', { class: 'painel grupo-configuracao' },
            elemento('h2', {}, 'Serviço de validação'), estado, testar, avancado, dialogo.janela),
        elemento('section', { class: 'painel grupo-configuracao' },
            elemento('h2', {}, 'Armazenamento e backup'),
            ultimoBackup, elemento('label', { class: 'opcao-backup' }, incluir, 'Incluir minha chave criptografada no backup'),
            controlesArquivos({ ...arquivos, exportar: () => arquivos.exportar(incluir.checked) })),
        elemento('section', { class: 'painel grupo-configuracao' },
            elemento('h2', {}, 'Limpeza de dados'),
            elemento('p', {}, 'Exporte um backup antes de limpar o projeto e as avaliações deste navegador.'),
            botao('Limpar dados locais', limpar, { class: 'botao-destrutivo' })));
}
