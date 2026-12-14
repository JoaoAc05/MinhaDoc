import { enderecoVideo, reprodutorVideo } from '../../componentes/reprodutor-video.js';
import { destaque, paragrafo, secaoLeitura, tabelaLeitura } from '../../paginas/conteudo-leitura.js';

const videoaula = {
    titulo: 'Inteligência artificial e responsabilidade acadêmica',
    video: { identificadorYoutube: 'npzxmDLJhoU' },
};

export const visaoGeral = {
    id: 'visao-geral',
    titulo: 'Visão geral',
    descricao: 'Compreenda o papel da inteligência artificial na formação em ADS e preserve sua autonomia ao estudar.',
    mostrar: () => [
        secaoLeitura('Aprenda com a IA',
            paragrafo('Compreenda conceitos, esclareça dúvidas e amplie seus conhecimentos.')),
        secaoLeitura('Qual deve ser o papel da IA?',
            paragrafo('A IA pode complementar o estudo ao explicar conceitos, esclarecer dúvidas e ajudar a investigar possibilidades. Nos Projetos Interdisciplinares, cada etapa do produto é uma oportunidade de desenvolver competências técnicas. Delegar a execução pode encobrir lacunas de aprendizagem.'),
            tabelaLeitura('Apoio e substituição da aprendizagem', ['Apoio à aprendizagem', 'Substituição da aprendizagem'], [
                ['Compreender conceitos', 'Delegar o desenvolvimento'],
                ['Esclarecer dúvidas', 'Solicitar soluções prontas'],
                ['Investigar possibilidades', 'Terceirizar decisões técnicas'],
                ['Desenvolver senso crítico', 'Produzir trabalhos sem compreensão'],
                ['Ampliar conhecimentos', 'Copiar conteúdos gerados'],
            ]),
            destaque('Use a IA para aprender a fazer. Desenvolva você mesmo a solução.'),
            paragrafo('A formação em ADS prepara você para desenvolver, explicar e manter produtos de software com autonomia.')),
        secaoLeitura(videoaula.titulo,
            enderecoVideo(videoaula.video.identificadorYoutube) ? reprodutorVideo(videoaula)
                : paragrafo('Videoaula opcional prevista sobre aprendizagem, dependência tecnológica e responsabilidade acadêmica.')),
    ],
};
