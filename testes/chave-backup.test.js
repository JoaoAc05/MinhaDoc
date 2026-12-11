// @vitest-environment node
import { expect, it } from 'vitest';
import { criarProjeto } from '../fonte/estado/projeto.js';
import { importarBackup } from '../fonte/servicos/arquivos-projeto.js';
import { escreverProjeto } from '../fonte/servicos/formato-projeto.js';
import { desbloquearChave, protegerChave } from '../fonte/servicos/chave-backup.js';

it('protege a chave no JSON e só a recupera com a senha correta', async () => {
    const projeto = criarProjeto();
    const chave = 'AQ.chave-propria-ficticia-do-aluno';
    const senha = 'uma senha exclusiva para o backup';
    const chaveProtegida = await protegerChave(chave, senha);
    const json = JSON.stringify({ versaoBackup: 1, projeto: JSON.parse(escreverProjeto(projeto)), chaveProtegida });
    expect(json).not.toContain(chave);
    expect(json).not.toContain(senha);
    const backup = await importarBackup(new Blob([json]));
    expect(backup.projeto).toEqual(projeto);
    await expect(desbloquearChave(backup.chaveProtegida, 'senha incorreta')).rejects.toThrow();
    await expect(desbloquearChave(backup.chaveProtegida, senha)).resolves.toBe(chave);
});
