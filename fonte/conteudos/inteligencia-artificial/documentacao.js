import { elemento } from '../../componentes/elementos.js';
import { listaLeitura, paragrafo, secaoLeitura } from '../../paginas/conteudo-leitura.js';

export const documentacao = {
    id: 'documentacao',
    titulo: 'IA na documentação',
    descricao: 'A documentação registra o que você aprendeu, as decisões da equipe e as atividades realizadas.',
    mostrar: () => [
        secaoLeitura('Autoria da documentação',
            paragrafo('Escreva seus próprios textos, explique as decisões tomadas, relate o que foi realizado e confira as fontes que consultou. A redação e a responsabilidade pelo conteúdo são suas.')),
        secaoLeitura('Como o MinhaDoc utiliza a IA?',
            paragrafo('O MinhaDoc avalia textos que você elaborou e oferece orientações de revisão.'),
            listaLeitura(['O aluno pesquisa.', 'O aluno compreende.', 'O aluno escreve.',
                'O MinhaDoc avalia e orienta.', 'O aluno aprimora.'], true),
            paragrafo('A pontuação é orientativa. A avaliação acadêmica cabe ao professor ou mentor. O feedback não garante a correção das informações nem confirma referências. A análise da escrita não comprova autoria humana ou uso de IA.'),
            elemento('p', {}, 'Em ', elemento('a', { href: '#/documentacao/identificacao' }, 'Minha Documentação'),
                ', consulte o aviso de privacidade exibido ao clicar em Validar em um tópico com texto.'),
            elemento('p', {}, elemento('a', { href: '#/pesquisa-cientifica' }, 'Consultar Pesquisa Científica'))),
    ],
};
