import { elemento } from '../../componentes/elementos.js';
import { destaque, listaLeitura, paragrafo, secaoLeitura, tabelaLeitura } from '../../paginas/conteudo-leitura.js';

export const integridadeAcademica = {
    id: 'integridade-academica',
    titulo: 'Integridade acadêmica',
    descricao: 'Reconheça a autoria das fontes e relate com precisão o que sua equipe desenvolveu, observou e testou.',
    mostrar: () => [
        secaoLeitura('Autoria e plágio',
            paragrafo('Plágio é apresentar ideias, textos ou outros conteúdos de terceiros como se fossem próprios. Copiar, traduzir ou trocar algumas palavras mantém a necessidade de citar a fonte.'),
            tabelaLeitura('Situações e condutas adequadas', ['Situação', 'Conduta adequada'], [
                ['Reproduzir um trecho literal', 'Utilize citação direta.'],
                ['Explicar uma ideia de outro autor', 'Elabore uma interpretação própria e cite a fonte.'],
                ['Usar imagem ou diagrama de terceiros', 'Identifique a fonte e respeite as condições de utilização.'],
                ['Apresentar resultados do projeto', 'Relate o que foi efetivamente desenvolvido, observado ou testado.'],
            ])),
        secaoLeitura('Referências inexistentes ou incorretas',
            paragrafo('Ferramentas de IA podem inventar títulos, autores, DOI e resultados. Mesmo uma fonte real pode não sustentar a afirmação apresentada.'),
            listaLeitura([
                'Busque o título e localize a publicação original.',
                'Confira autores, ano, veículo e DOI ou endereço, quando disponível.',
                'Leia a parte que fundamenta a afirmação.',
                'Confirme sua interpretação.',
                'Registre a citação e a referência correspondentes.',
            ], true)),
        secaoLeitura('Uso responsável da inteligência artificial',
            paragrafo('Use IA para explorar palavras-chave, traduzir termos, esclarecer conceitos ou revisar a clareza. Leia as fontes, mantenha a autoria da equipe e relate somente os resultados observados.'),
            paragrafo('Você é responsável pelo conteúdo entregue e deve seguir as orientações do mentor e as regras institucionais. O MinhaDoc oferece orientação e avaliação pedagógica. O feedback não comprova autoria, ausência de plágio ou existência de referências.'),
            elemento('p', {}, elemento('a', { href: '#/inteligencia-artificial' }, 'Consultar a seção Inteligência artificial'))),
        secaoLeitura('Antes de utilizar uma informação',
            listaLeitura([
                'Consultei uma fonte real e confiável?',
                'Entendi a informação e consigo explicá-la com minhas palavras?',
                'A fonte realmente sustenta minha afirmação?',
                'Identifiquei corretamente a autoria e registrei a referência?',
                'O texto representa o que meu projeto realmente desenvolve?',
            ]),
            destaque('A documentação demonstra o que a equipe aprendeu ao desenvolver o produto. Use a pesquisa e a IA para compreender o problema e aprimorar seu próprio trabalho.')),
    ],
};
