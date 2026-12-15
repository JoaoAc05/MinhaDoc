import { botao, elemento } from './elementos.js';
import { contarPalavras } from '../../compartilhado/contrato.js';
import { LIMITE_CAMPO, LIMITE_LINHAS, LIMITE_TEXTO } from '../estado/limites.js';

export function campo(rotulo, controle) {
    return elemento('label', { class: 'campo' }, elemento('span', {}, rotulo), controle);
}

export function vincular(controle, valor, atualizar) {
    controle.value = valor;
    controle.addEventListener('input', () => atualizar(controle.value));
    return controle;
}

export function contarTexto(texto) {
    const palavras = contarPalavras(texto);
    return { palavras, caracteres: [...texto].length };
}

export function editorTexto(valor, atualizar, limite = LIMITE_TEXTO) {
    const contador = elemento('p', { class: 'contador', id: 'contador-texto' });
    function atualizarContador(texto) {
        const { palavras, caracteres } = contarTexto(texto);
        contador.textContent = palavras + ' palavras · ' + caracteres + ' caracteres';
    }
    atualizarContador(valor);
    const controle = vincular(elemento('textarea', {
        rows: '8', maxlength: limite, 'aria-describedby': 'contador-texto',
        placeholder: 'Comece a escrever aqui…',
    }), valor, (texto) => {
        atualizar(texto);
        atualizarContador(texto);
    });
    return elemento('div', {}, campo('Seu texto', controle), contador);
}

function editorLinhas(linhas, { criarLinha, desenharLinha, recipiente, nome }) {
    const limite = elemento('p', { class: 'texto-secundario', role: 'status' });
    function avisarAlteracao() {
        recipiente.dispatchEvent(new Event('projetoalterado', { bubbles: true }));
    }
    const adicionar = botao('Adicionar ' + nome, () => {
        linhas.push(criarLinha());
        desenhar(linhas.length - 1);
        avisarAlteracao();
    });
    function desenhar(indiceFoco) {
        recipiente.replaceChildren(...linhas.map((linha, indice) => {
            const remover = botao('Remover', () => {
                linhas.splice(indice, 1);
                desenhar(Math.min(indice, linhas.length - 1));
                avisarAlteracao();
            }, { class: 'botao-destrutivo', 'aria-label': 'Remover ' + nome + ' ' + (indice + 1) });
            return desenharLinha(linha, indice, remover);
        }));
        adicionar.disabled = linhas.length >= LIMITE_LINHAS;
        limite.textContent = adicionar.disabled ? 'Limite atingido: ' + LIMITE_LINHAS + ' registros.' : '';
        if (indiceFoco === undefined) return;
        const linha = recipiente.children[indiceFoco];
        (linha?.querySelector('input') ?? adicionar).focus();
    }
    desenhar();
    return { adicionar, recipiente, limite };
}

export function editorLista(linhas, nome = 'item') {
    const { adicionar, recipiente, limite } = editorLinhas(linhas, {
        nome,
        recipiente: elemento('ul', { class: 'lista-editor' }),
        criarLinha: () => '',
        desenharLinha: (valor, indice, remover) => {
            const rotulo = nome + ' ' + (indice + 1);
            const controle = vincular(elemento('input', { type: 'text', 'aria-label': rotulo, maxlength: LIMITE_CAMPO }),
                valor, (texto) => { linhas[indice] = texto; });
            return elemento('li', {}, controle, remover);
        },
    });
    return elemento('div', { class: 'linhas-editor' }, recipiente, adicionar, limite);
}

export function editorTabela(linhas, colunas) {
    const entradas = Object.entries(colunas);
    const { adicionar, recipiente, limite } = editorLinhas(linhas, {
        nome: 'linha',
        recipiente: elemento('tbody'),
        criarLinha: () => Object.fromEntries(entradas.map(([chave]) => [chave, ''])),
        desenharLinha: (linha, indice, remover) => {
            const celulas = entradas.map(([chave, nome]) => {
                const controle = vincular(elemento('input', {
                    type: 'text', maxlength: LIMITE_CAMPO, 'aria-label': nome + ', linha ' + (indice + 1),
                }), linha[chave], (texto) => { linha[chave] = texto; });
                return elemento('td', {}, controle);
            });
            return elemento('tr', {}, ...celulas, elemento('td', {}, remover));
        },
    });
    const cabecalho = elemento('tr', {}, ...[...Object.values(colunas), 'Ações']
        .map((nome) => elemento('th', { scope: 'col' }, nome)));
    return elemento('div', { class: 'linhas-editor' },
        elemento('div', { class: 'rolagem-tabela', tabindex: '0', role: 'region', 'aria-label': 'Tabela editável' },
            elemento('table', {}, elemento('thead', {}, cabecalho), recipiente)),
        adicionar, limite);
}
