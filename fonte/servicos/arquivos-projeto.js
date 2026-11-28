import { LIMITE_ARQUIVO } from '../estado/limites.js';
import { escreverProjeto, lerProjeto } from './formato-projeto.js';

export async function importarProjeto(arquivo) {
    if (arquivo.size > LIMITE_ARQUIVO) throw new Error('O arquivo excede o limite de 4 MiB.');
    let conteudo;
    try {
        conteudo = await arquivo.text();
    } catch {
        throw new Error('Não foi possível ler o arquivo selecionado.');
    }
    return lerProjeto(conteudo);
}

export function exportarProjeto(projeto) {
    const arquivo = new Blob([escreverProjeto(projeto)], { type: 'application/json' });
    const endereco = URL.createObjectURL(arquivo);
    const link = document.createElement('a');
    link.href = endereco;
    link.download = 'minhadoc-projeto.json';
    try {
        link.click();
    } finally {
        window.setTimeout(() => URL.revokeObjectURL(endereco), 1000);
    }
}
