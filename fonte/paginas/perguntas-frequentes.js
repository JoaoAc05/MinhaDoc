import { elemento, linkExterno } from '../componentes/elementos.js';
import { paragrafo, secaoLeitura } from './conteudo-leitura.js';

const grupos = [
    ['Escrita acadêmica', [
        ['Como faço o sumário automático no Word?', 'Aplique estilos de título conforme os níveis das seções. Em Referências, insira um sumário automático. Atualize-o depois de alterar títulos ou páginas e compare a formatação com o modelo institucional.',
            ['Guia do Word para inserir um sumário', 'https://support.microsoft.com/pt-br/word/training/insert-a-table-of-contents']],
        ['Qual é a diferença entre citação e referência?', 'A citação identifica no texto a origem de uma ideia, informação ou trecho. A referência reúne os dados da obra para que a pessoa leitora possa encontrá-la. Confira se cada fonte citada tem sua referência.'],
        ['Como escolho as ferramentas para os diagramas?', 'Comece pelo artefato solicitado. Para um DER, use uma ferramenta de modelagem de dados. Para arquitetura ou casos de uso, escolha uma ferramenta de diagramas e valide a representação com o mentor.'],
    ]],
    ['Uso do MinhaDoc', [
        ['Onde ficam os meus textos?', 'Os dados ficam no navegador usado para editar. Exporte um backup JSON antes de trocar de dispositivo ou limpar os dados do navegador.'],
        ['O backup JSON serve para entregar o trabalho?', 'Use o JSON para guardar ou transferir os dados do MinhaDoc. Organize a entrega no formato institucional combinado com o mentor.'],
        ['O que fazer se a avaliação por IA estiver indisponível?', 'Continue escrevendo e exporte um backup. Use as orientações dos tópicos para revisar o texto ou leve uma dúvida específica ao mentor.'],
        ['A pontuação por IA conta como nota?', 'A pontuação é uma indicação pedagógica para orientar a revisão. A avaliação acadêmica segue os critérios do curso e do mentor.'],
    ]],
];

export const perguntasFrequentes = {
    id: 'perguntas-frequentes',
    titulo: 'Perguntas frequentes',
    descricao: 'Respostas sobre escrita acadêmica, backups e avaliação no MinhaDoc.',
    mostrar: () => grupos.map(([tema, perguntas]) => secaoLeitura(tema,
        ...perguntas.map(([pergunta, resposta, recurso]) =>
            elemento('details', {}, elemento('summary', {}, pergunta), paragrafo(resposta),
                ...(recurso ? [elemento('p', {}, linkExterno(...recurso))] : []))))),
};
