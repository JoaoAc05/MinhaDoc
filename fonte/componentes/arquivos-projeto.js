import { botao, elemento } from './elementos.js';
import { icone } from './icones.js';

export function controlesArquivos({ importar, exportar, estado }) {
    const arquivo = elemento('input', { type: 'file', accept: '.json,application/json', hidden: '' });
    const abrir = botao('Importar', () => arquivo.click(), { class: 'com-icone', 'aria-label': 'Importar JSON' });
    const baixar = botao('Exportar', exportar, { class: 'com-icone', 'aria-label': 'Exportar JSON' });
    abrir.prepend(icone('importar'));
    baixar.prepend(icone('exportar'));
    arquivo.addEventListener('change', () => {
        const escolhido = arquivo.files[0];
        arquivo.value = '';
        if (escolhido) importar(escolhido);
    });

    return elemento('section', { class: 'portabilidade', 'aria-label': 'Arquivos do projeto' },
        elemento('p', { class: 'estado-armazenamento', role: 'status' }, estado),
        elemento('div', { class: 'acoes-arquivos' }, abrir, baixar, arquivo),
        elemento('p', { class: 'privacidade-local' },
            'Exporte um backup JSON regularmente. Em dispositivos compartilhados, outras pessoas com acesso ao mesmo navegador podem ver estes dados.'));
}
