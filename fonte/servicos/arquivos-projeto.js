import { LIMITE_ARQUIVO } from '../estado/limites.js';
import { escreverProjeto, lerProjeto } from './formato-projeto.js';
import { objeto } from '../../compartilhado/contrato.js';
import { chaveProtegidaValida } from './chave-backup.js';

export async function importarProjeto(arquivo) {
    return (await importarBackup(arquivo)).projeto;
}

export async function importarBackup(arquivo) {
    if (arquivo.size > LIMITE_ARQUIVO) throw new Error('O arquivo excede o limite de 4 MiB.');
    let conteudo;
    try {
        conteudo = await arquivo.text();
    } catch {
        throw new Error('Não foi possível ler o arquivo selecionado.');
    }
    return lerBackup(conteudo);
}

function lerBackup(conteudo) {
    let dados;
    try { dados = JSON.parse(conteudo); } catch { return { projeto: lerProjeto(conteudo) }; }
    if (dados?.versaoBackup !== 1) return { projeto: lerProjeto(conteudo) };
    if (!objeto(dados, ['versaoBackup', 'projeto', 'chaveProtegida']) || !chaveProtegidaValida(dados.chaveProtegida)) {
        throw new Error('O backup protegido é inválido.');
    }
    return { projeto: lerProjeto(JSON.stringify(dados.projeto)), chaveProtegida: dados.chaveProtegida };
}

export function exportarProjeto(projeto, chaveProtegida) {
    const texto = escreverProjeto(projeto);
    const conteudo = chaveProtegida ? JSON.stringify({ versaoBackup: 1, projeto: JSON.parse(texto), chaveProtegida }) : texto;
    const arquivo = new Blob([conteudo], { type: 'application/json' });
    if (arquivo.size > LIMITE_ARQUIVO) throw new Error('O backup excede o limite de 4 MiB.');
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
