import { chaveGeminiValida, LIMITE_CHAVE_GEMINI } from '../../compartilhado/contrato.js';
import { controlesArquivos } from '../componentes/arquivos-projeto.js';
import { botao, elemento, linkExterno } from '../componentes/elementos.js';
import { dialogoValidacao } from '../componentes/turnstile.js';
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
    });
    const remover = botao('Remover chave', () => {
        definirChave('');
        campo.value = '';
        informar('Chave removida.', 'sucesso');
        atualizar();
    });
    const testar = botao('Testar conexão com o Gemini', dialogo.abrir);
    dialogo.janela.addEventListener('close', () => testar.focus());
    const incluir = elemento('input', { type: 'checkbox' });

    function atualizar() {
        const propria = Boolean(obterChave());
        estado.textContent = propria ? 'Usando chave própria nesta sessão.' : 'Usando a chave institucional.';
        salvar.disabled = testando;
        remover.disabled = testando || !propria;
        testar.disabled = testando || !propria || !endereco || !chaveSite;
        incluir.disabled = !propria;
        if (!propria) incluir.checked = false;
    }
    atualizar();

    return elemento('article', { class: 'painel painel-configuracao' },
        elemento('h1', { tabindex: '-1' }, 'Configuração'),
        elemento('section', { class: 'grupo-configuracao' },
            elemento('h2', {}, 'Chave do Gemini'),
            elemento('p', {}, 'A chave fica em memória até recarregar ou fechar a página. Com chave própria, o intervalo de cinco minutos não se aplica. A cota e a cobrança seguem o seu projeto no Google.'),
            elemento('label', { for: campo.id }, 'Minha chave do Gemini'), campo,
            estado, elemento('div', { class: 'validacao' }, salvar, remover, testar), dialogo.janela,
            elemento('p', {}, 'Abra o ', linkExterno('Google AI Studio', 'https://aistudio.google.com/apikey'),
                ', selecione ou crie um projeto, gere uma chave da API e cole-a no campo acima.')),
        elemento('section', { class: 'grupo-configuracao' },
            elemento('h2', {}, 'Dados locais'),
            elemento('p', {}, 'Exporte um backup antes de limpar o projeto e as avaliações deste navegador.'),
            ultimoBackup, elemento('label', { class: 'opcao-backup' }, incluir, 'Incluir minha chave criptografada no backup'),
            controlesArquivos({ ...arquivos, exportar: () => arquivos.exportar(incluir.checked) }),
            botao('Limpar dados locais', limpar)));
}
