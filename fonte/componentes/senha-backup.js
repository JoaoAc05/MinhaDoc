import { botao, elemento } from './elementos.js';

export function pedirSenha({ exportando, executar }) {
    return new Promise((resolver) => {
        const senha = elemento('input', { type: 'password', maxlength: '256', required: '',
            autocomplete: exportando ? 'new-password' : 'off', autofocus: '' });
        const titulo = elemento('h2', { id: 'titulo-senha-backup' }, exportando ? 'Proteger a chave' : 'Desbloquear a chave');
        const aviso = elemento('p', { class: 'aviso-dialogo', role: 'alert' });
        const confirmar = elemento('button', { type: 'submit' }, exportando ? 'Proteger e exportar' : 'Desbloquear');
        const cancelar = botao(exportando ? 'Cancelar' : 'Importar só o projeto', () => janela.close());
        const formulario = elemento('form', { class: 'formulario-senha-backup' },
            elemento('label', {}, 'Senha do backup', senha), aviso,
            elemento('div', { class: 'validacao' }, cancelar, confirmar));
        const janela = elemento('dialog', { 'aria-labelledby': titulo.id }, titulo,
            elemento('p', {}, exportando ? 'Crie uma senha exclusiva com pelo menos 12 caracteres e guarde-a para a importação.'
                : 'Informe a senha criada na exportação.'), formulario);
        janela.addEventListener('close', () => {
            senha.value = '';
            janela.remove();
            resolver();
        });
        formulario.addEventListener('submit', async (evento) => {
            evento.preventDefault();
            if (exportando && senha.value.length < 12) {
                aviso.textContent = 'Use pelo menos 12 caracteres.';
                return;
            }
            confirmar.disabled = true;
            senha.readOnly = true;
            cancelar.disabled = true;
            try {
                const resultado = await executar(senha.value);
                if (!janela.open) return;
                resolver(resultado);
                janela.close();
            } catch {
                aviso.textContent = exportando ? 'Não foi possível proteger a chave.' : 'Senha incorreta ou chave danificada.';
            } finally {
                confirmar.disabled = false;
                cancelar.disabled = false;
                senha.readOnly = false;
            }
        });
        document.body.append(janela);
        janela.showModal();
    });
}
