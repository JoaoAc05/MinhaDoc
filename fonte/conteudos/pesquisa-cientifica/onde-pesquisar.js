import { elemento, linkExterno } from '../../componentes/elementos.js';
import { fontesPesquisa } from '../../paginas/catalogo.js';
import { alertaLeitura, listaLeitura, paragrafo, secaoLeitura } from '../../paginas/conteudo-leitura.js';

function plataforma(nome, endereco, ...conteudo) {
    return secaoLeitura(nome, ...conteudo, elemento('p', {}, linkExterno('Acessar ' + nome, endereco)));
}

export const ondePesquisar = {
    id: 'onde-pesquisar',
    titulo: 'Onde pesquisar',
    descricao: 'Use estas três plataformas para localizar publicações relacionadas ao seu projeto.',
    mostrar: () => [
        plataforma('Google Acadêmico', fontesPesquisa['Google Acadêmico'],
            paragrafo('Ponto de partida para encontrar artigos, livros, trabalhos de congressos, dissertações e teses.'),
            listaLeitura([
                'Busque palavras-chave do problema ou da tecnologia.',
                'Use o filtro de ano quando precisar de informações recentes.',
                'Procure o texto completo ou PDF, quando disponível.',
                'Explore “Citado por” e “Artigos relacionados” para encontrar outros trabalhos.',
                'Acesse a publicação original e confira os dados antes de citar.',
            ]),
            alertaLeitura('Estar no Google Acadêmico não garante que o trabalho tenha passado por revisão por pares.')),
        plataforma('SciELO', fontesPesquisa.SciELO,
            paragrafo('Biblioteca eletrônica de publicações científicas de acesso aberto, útil para encontrar estudos brasileiros e pesquisas sobre contextos sociais, econômicos e organizacionais.'),
            paragrafo('Pesquise pelo assunto, refine por idioma, ano ou outros filtros disponíveis e consulte o texto completo. Confira a relevância para o seu projeto.')),
        plataforma('Portal de Periódicos CAPES', fontesPesquisa['Portal CAPES'],
            paragrafo('Reúne publicações científicas de várias áreas e bases nacionais e internacionais. Pode ajudar quando a pesquisa exige materiais mais especializados.'),
            paragrafo('Pesquise termos específicos, refine os resultados e confira as opções de texto completo. Parte do conteúdo depende de acesso institucional.')),
        secaoLeitura('Dica de pesquisa',
            paragrafo('Comece pelo Google Acadêmico e complemente com as demais plataformas quando precisar. Se um artigo estiver indisponível, procure uma versão de acesso aberto ou outro trabalho pertinente. Leia a publicação antes de citá-la.')),
    ],
};
