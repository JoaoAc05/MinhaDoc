import { botao, elemento } from './elementos.js';

export function controlesArquivos({ importar, exportar, mensagem, estado }) {
    const arquivo = elemento('input', { type: 'file', accept: '.json,application/json', hidden: '' });
    const abrir = botao('Importar JSON', () => arquivo.click());
    const baixar = botao('Exportar JSON', exportar);
    arquivo.addEventListener('change', () => {
        const escolhido = arquivo.files[0];
        arquivo.value = '';
        if (escolhido) importar(escolhido);
    });

    return elemento('section', { class: 'portabilidade', 'aria-label': 'Arquivos do projeto' },
        elemento('p', { class: 'estado-armazenamento', role: 'status' }, estado),
        elemento('div', { class: 'acoes-arquivos' }, abrir, baixar, arquivo),
        elemento('p', { class: 'mensagem-arquivos', role: 'status' }, mensagem),
        elemento('p', { class: 'privacidade-local' }, 'Em dispositivos compartilhados, outras pessoas com acesso ao mesmo navegador podem ver estes dados.'));
}
