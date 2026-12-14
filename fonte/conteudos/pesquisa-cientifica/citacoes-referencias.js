import { elemento, linkExterno } from '../../componentes/elementos.js';
import { fontesPesquisa } from '../../paginas/catalogo.js';
import { destaque, exemploLeitura, listaLeitura, paragrafo, secaoLeitura } from '../../paginas/conteudo-leitura.js';

const modelos = [
    ['Artigo científico', 'SOBRENOME, Nome. ', 'Título do artigo', '. ', 'Título do periódico',
        ', local, v. X, n. X, p. XX–XX, ano. DOI: identificador, quando existente. Para materiais online, inclua os dados de disponibilidade e acesso aplicáveis.'],
    ['Livro', 'SOBRENOME, Nome. ', 'Título do livro', ': subtítulo. Edição, quando aplicável. Local: Editora, ano.'],
    ['Trabalho de congresso', 'SOBRENOME, Nome. ', 'Título do trabalho', '. In: NOME DO EVENTO, número, ano, local. ',
        'Anais [...]', '. Local: Editora, ano. p. XX–XX.'],
    ['Documento ou página eletrônica', 'AUTOR OU INSTITUIÇÃO. ', 'Título do documento',
        '. Dados de publicação aplicáveis. Disponível em: endereço eletrônico. Acesso em: dia mês ano.'],
];

function modeloReferencia([tipo, inicio, titulo, complemento, veiculo, fim = '']) {
    return elemento('div', { class: 'modelo-referencia' },
        elemento('h3', {}, tipo),
        elemento('p', {}, inicio, elemento('strong', {}, titulo), complemento,
            ...(veiculo ? [elemento('cite', {}, veiculo), fim] : [])));
}

export const citacoesReferencias = {
    id: 'citacoes-referencias',
    titulo: 'Citações e referências bibliográficas',
    descricao: 'Mostre de onde vieram as ideias e permita que outras pessoas localizem as fontes consultadas.',
    mostrar: () => [
        secaoLeitura('Qual é a diferença?',
            paragrafo('A citação identifica, no texto, a origem da ideia ou informação. A referência reúne os dados para localizar a publicação na lista ao final da documentação. Inclua as fontes efetivamente consultadas e confira a correspondência entre a lista e o texto.')),
        secaoLeitura('Citação indireta — recomendada',
            paragrafo('Explique a ideia com suas palavras, preserve o sentido original e indique a autoria.'),
            paragrafo('Exemplos de estrutura:'), listaLeitura([
                'Segundo Sobrenome (2024), [ideia compreendida a partir da fonte].',
                '[Ideia compreendida a partir da fonte] (Sobrenome, 2024).',
            ]),
            destaque('No StockManager, relacione uma dificuldade de gestão de estoque identificada em uma fonte real às funcionalidades propostas. Use apenas resultados apresentados na fonte.')),
        secaoLeitura('Citação direta curta',
            paragrafo('Reproduza literalmente um trecho de até três linhas, entre aspas. Indique autoria, ano e página ou localização, quando disponível.'),
            exemploLeitura('Exemplo de estrutura: Segundo Sobrenome (2024, p. 15), “trecho reproduzido exatamente da publicação consultada”.')),
        secaoLeitura('Citação direta longa',
            paragrafo('Apresente trechos com mais de três linhas em bloco separado, sem aspas, com fonte menor, espaçamento simples e recuo padronizado. A ABNT NBR 10520 recomenda recuo de 4 cm. Indique autoria, ano e página ou localização, quando disponível. Siga a formatação institucional vigente.'),
            paragrafo('Exemplo de estrutura (trecho fictício):'),
            elemento('blockquote', { class: 'citacao-longa' },
                'O registro das entradas e saídas permite identificar quais itens precisam ser repostos. Quando a equipe atualiza esses registros no momento da movimentação, é possível comparar a quantidade disponível com a quantidade necessária para atender aos pedidos. A comparação também ajuda a identificar divergências entre a contagem física e os dados do sistema. Antes de corrigir uma divergência, a equipe deve verificar os registros de movimentação e documentar o motivo do ajuste. (Sobrenome, 2024, p. 15).')),
        secaoLeitura('Citação de citação (apud)',
            paragrafo('Procure a fonte original. Quando só tiver acesso a ela por meio de outra publicação, use apud e inclua na lista de referências a obra que você efetivamente consultou.'),
            exemploLeitura('Exemplo de estrutura: Autor original (ano apud Autor consultado, ano).')),
        secaoLeitura('Modelos de referências',
            paragrafo('Os exemplos de estrutura abaixo são didáticos. Use os dados da fonte consultada e ajuste a formatação ao tipo de documento e ao modelo institucional. Documento eletrônico inclui documentação técnica.'),
            ...modelos.map(modeloReferencia),
            paragrafo('Se uma informação estiver ausente, confira a fonte e o modelo institucional. Evite inventar autoria, datas, páginas ou DOI.')),
        secaoLeitura('Ferramentas e conferência',
            elemento('p', {}, 'O ', linkExterno('Google Acadêmico', fontesPesquisa['Google Acadêmico']),
                ' oferece dados bibliográficos, e o ', linkExterno('Zotero', 'https://www.zotero.org/'),
                ' auxilia na organização das referências. Confira os dados manualmente.'),
            elemento('p', {}, 'Confira autoria, título, ano, veículo, endereço ou DOI e a correspondência entre citações e referências. Você pode consultar o identificador em ',
                linkExterno('doi.org', 'https://doi.org/'), '. Um DOI não garante a qualidade da publicação.'),
            destaque('Siga as versões vigentes da ABNT NBR 10520 para citações e da ABNT NBR 6023 para referências. Confirme com o responsável pedagógico a aplicação das normas e a formatação final conforme o modelo institucional.')),
    ],
};
