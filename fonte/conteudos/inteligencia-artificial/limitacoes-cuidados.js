import { elemento } from '../../componentes/elementos.js';
import { icone } from '../../componentes/icones.js';
import { paragrafo, secaoLeitura, tabelaLeitura } from '../../paginas/conteudo-leitura.js';

export const limitacoesCuidados = {
    id: 'limitacoes-cuidados',
    titulo: 'Limitações e cuidados',
    descricao: 'Confira o que a IA apresenta e preserve a capacidade de explicar e manter seu próprio projeto.',
    mostrar: () => [
        secaoLeitura('A inteligência artificial pode cometer erros',
            tabelaLeitura('Limitações e consequências', ['Limitação', 'Possível consequência'], [
                ['Dependência excessiva', 'Perder autonomia para resolver problemas.'],
                ['Respostas inconsistentes', 'Ter dificuldade para compreender o assunto.'],  
                ['Soluções genéricas', 'Tomar decisões incompatíveis com o projeto.'],
                ['Informações incorretas', 'Aprender conceitos equivocados.'],                
                ['Referências inexistentes', 'Fundamentar o trabalho em fontes inválidas.'],                
                ['Código com vulnerabilidades', 'Comprometer a segurança do sistema.'],                
                ['Informações desatualizadas', 'Adotar práticas ou tecnologias inadequadas.'],              
            ]),
            paragrafo('Mesmo uma resposta convincente pode conter erros. Verifique as informações em fontes confiáveis e documentações oficiais. Consulte o mentor quando houver dúvidas.')),
        secaoLeitura('A falsa sensação de conhecimento',
            elemento('div', { class: 'grade-leitura' },
                elemento('div', { class: 'aviso' }, elemento('h3', {}, 'Possuir um sistema funcional'),
                    paragrafo('O sistema executa funcionalidades e apresenta resultados aparentemente corretos.')),
                elemento('div', { class: 'aviso' }, elemento('h3', {}, 'Possuir conhecimento técnico'),
                    paragrafo('O desenvolvedor compreende, explica, modifica, mantém e evolui o sistema com autonomia.'))),
            paragrafo('Um sistema que funciona, por si só, não demonstra que a equipe adquiriu as competências necessárias para desenvolvê-lo.')),
        elemento('section', { class: 'painel secao-leitura aviso aviso-alerta', 'aria-labelledby': 'alerta-dominio-tecnico' },
            elemento('h2', { id: 'alerta-dominio-tecnico', class: 'com-icone' },
                icone('alerta'), 'Atenção: seu projeto poderá ser reprovado'),
            paragrafo('Durante a apresentação do Projeto Interdisciplinar, você deverá demonstrar domínio do produto, dos conhecimentos aplicados e das decisões da equipe. O uso inadequado de IA pode dificultar a explicação do sistema e a justificativa das escolhas tecnológicas.'),
            elemento('p', {}, elemento('strong', {}, 'A falta de domínio técnico e conceitual pode comprometer a avaliação e resultar em reprovação.')),
            paragrafo('Mesmo com um produto funcional e uma documentação bem apresentada, você precisa compreender o que escreveu, como o sistema funciona e como corrigir ou melhorar a solução. Isso inclui regras de negócio, tecnologias, banco de dados e arquitetura, quando pertinentes à etapa.')),
        secaoLeitura('Consequências na formação profissional',
            paragrafo('Sem compreender a solução, o profissional pode ter dificuldade para diagnosticar falhas, manter o software, avaliar riscos e tomar decisões quando a IA não oferece uma resposta adequada. A graduação é a oportunidade de praticar essas competências.')),
        secaoLeitura('Privacidade e segurança',
            paragrafo('Mantenha fora dessas ferramentas senhas, chaves de API, tokens, credenciais de banco de dados e dados pessoais de terceiros. Compartilhe informações confidenciais ou código proprietário somente se houver autorização. Prefira exemplos fictícios ou devidamente anonimizados e confira como a ferramenta trata os dados antes de enviar.')),
    ],
};
