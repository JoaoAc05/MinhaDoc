import { elemento } from '../componentes/elementos.js';
import { listaLeitura, paragrafo, secaoLeitura } from './conteudo-leitura.js';

export const inteligenciaArtificial = {
    id: 'inteligencia-artificial',
    titulo: 'Inteligência artificial',
    descricao: 'Use a IA como tutora de revisão e mantenha a autoria e a verificação das fontes sob responsabilidade da equipe.',
    mostrar: () => [
        secaoLeitura('Como pedir ajuda', listaLeitura([
            'Mostre um trecho de sua autoria e diga qual aspecto quer revisar, como clareza, coerência ou relação com o objetivo.',
            'Peça que a ferramenta aponte o trecho problemático, explique a dificuldade e faça uma pergunta para orientar sua revisão.',
            'Confira fatos e referências no material original. Reescreva com suas próprias palavras e discuta dúvidas com o mentor.',
        ], true), elemento('blockquote', {},
            'Revise a clareza deste parágrafo. Aponte um trecho vago, explique por que ele é vago e faça duas perguntas para eu revisar o texto.')),
        secaoLeitura('Avaliação no MinhaDoc',
            paragrafo('Ao confirmar o envio, o Gemini recebe o título, a etapa e o conteúdo do tópico selecionado. No plano gratuito, o Google pode usar o conteúdo para melhorar seus produtos. Retire dados pessoais e informações sigilosas antes de enviar.'),
            paragrafo('A pontuação orienta a revisão e não vale como nota acadêmica. A análise da escrita comenta características observáveis, como clareza e especificidade, e não comprova autoria.')),
        secaoLeitura('Instruções para um tutor externo',
            paragrafo('Use este arquivo como instrução inicial para uma ferramenta de sua escolha. Se a avaliação do MinhaDoc estiver indisponível, a revisão pelo próprio grupo e pelo mentor continua possível.'),
            elemento('a', {
                href: import.meta.env.BASE_URL + 'materiais/instrucoes-academicas.md',
                download: 'instrucoes-academicas.md',
            }, 'Baixar instruções para tutor acadêmico (Markdown)')),
    ],
};
