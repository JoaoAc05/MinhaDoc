import { elemento } from '../../componentes/elementos.js';
import { listaLeitura, paragrafo, secaoLeitura, tabelaLeitura } from '../../paginas/conteudo-leitura.js';

export const prompts = {
    id: 'prompts',
    titulo: 'Como elaborar bons prompts',
    descricao: 'Formule dúvidas específicas para receber explicações adequadas ao que você já sabe.',
    mostrar: () => [
        secaoLeitura('O que é um prompt?',
            paragrafo('Um prompt é a pergunta ou instrução que orienta a resposta de uma ferramenta de IA. Para estudar, descreva o assunto, indique sua dúvida e peça uma explicação que ajude você a raciocinar por conta própria.')),
        secaoLeitura('Estrutura de uma boa pergunta',
            tabelaLeitura('Elementos de uma pergunta para aprender', ['Elemento', 'Finalidade'], [
                ['Contexto', 'Explique o que está estudando.'],
                ['Dúvida', 'Identifique o que ainda precisa compreender.'],
                ['Conhecimento atual', 'Informe o que já sabe sobre o assunto.'],
                ['Objetivo', 'Descreva o que deseja aprender.'],
                ['Limitações', 'Peça que a IA deixe a execução da atividade a seu cargo.'],
                ['Formato', 'Solicite uma explicação, analogia ou exemplo didático.'],
            ])),
        secaoLeitura('Exemplo prático',
            elemento('h3', {}, 'Pergunta pouco específica'),
            paragrafo('Me explique banco de dados.'),
            elemento('h3', {}, 'Pergunta direcionada à aprendizagem'),
            elemento('blockquote', {}, 'Sou aluno de graduação em Análise e Desenvolvimento de Sistemas e estou estudando bancos de dados relacionais. Já compreendo tabelas, atributos e chaves primárias, mas tenho dificuldades para entender chaves estrangeiras e cardinalidade. Explique esses conceitos utilizando exemplos simples, sem desenvolver a modelagem do meu projeto. Ao final, apresente perguntas para que eu possa verificar se compreendi o assunto.')),
        secaoLeitura('Aprenda a questionar as respostas', listaLeitura([
            'Por que esse conceito funciona dessa maneira?',
            'Em quais situações ele se aplica?',
            'Quais são suas vantagens e limitações?',
            'Que outras abordagens existem e por que funcionam?',
            'O que preciso estudar para compreender melhor?',
            'Quais materiais posso consultar para verificar a informação?',
            'Há outro exemplo didático?',
        ])),
        secaoLeitura('Verifique se realmente aprendeu',
            paragrafo('Explique o assunto com suas próprias palavras sem consultar a resposta. Aplique o conceito a uma situação diferente. Se ainda tiver dificuldade para adaptar o exemplo ou explicar seu funcionamento, volte ao material de estudo.')),
    ],
};
