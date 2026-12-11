import { chaveGeminiValida, objeto } from '../../compartilhado/contrato.js';

const codificar = (dados) => btoa(String.fromCharCode(...new Uint8Array(dados)));
const decodificar = (dados) => Uint8Array.from(atob(dados), (letra) => letra.charCodeAt(0));
const utf8 = new TextEncoder();

async function derivarChave(senha, sal) {
    const base = await crypto.subtle.importKey('raw', utf8.encode(senha), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: sal, iterations: 600_000 },
        base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}

export async function protegerChave(chave, senha) {
    const sal = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const cifra = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await derivarChave(senha, sal), utf8.encode(chave));
    return { versao: 1, sal: codificar(sal), iv: codificar(iv), cifra: codificar(cifra) };
}

export function chaveProtegidaValida(dados) {
    return objeto(dados, ['versao', 'sal', 'iv', 'cifra']) && dados.versao === 1
        && typeof dados.sal === 'string' && /^[A-Za-z0-9+/]{22}==$/.test(dados.sal)
        && typeof dados.iv === 'string' && /^[A-Za-z0-9+/]{16}$/.test(dados.iv)
        && typeof dados.cifra === 'string' && dados.cifra.length >= 48 && dados.cifra.length <= 364
        && /^[A-Za-z0-9+/]+={0,2}$/.test(dados.cifra);
}

export async function desbloquearChave(dados, senha) {
    const chave = await derivarChave(senha, decodificar(dados.sal));
    const texto = new TextDecoder().decode(await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: decodificar(dados.iv) }, chave, decodificar(dados.cifra)));
    if (!chaveGeminiValida(texto)) throw new Error('Chave inválida.');
    return texto;
}
