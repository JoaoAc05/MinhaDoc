export default {
    identificador: 'design-interface-usuario',
    numero: '3.7',
    titulo: 'Design da Interface do Usuário (UI/UX)',
    tipo: 'orientacao',
    descricao: 'Apresente e justifique as escolhas de design da interface do sistema.',
    orientacao: 'Explique como a identidade visual, a paleta de cores, a tipografia, a organização dos elementos e os padrões de navegação contribuem para a usabilidade, a acessibilidade e a experiência do público-alvo.',
    orientacoesComplementares: [
        'Inclua imagens dos principais protótipos desenvolvidos, com número, título, fonte e uma breve explicação da finalidade de cada tela.',
        'Relacione as escolhas visuais às tarefas dos usuários. Mostre, por exemplo, como a interface facilita encontrar uma ação ou compreender a resposta do sistema.',
    ],
    exemplo: 'No StockManager, a tela web organiza o saldo dos produtos em uma lista pesquisável para o gerente. No celular, o estoquista vê o saldo antes de informar a quantidade e confirmar a saída. As duas telas usam tipografia sem serifa, contraste entre texto e fundo e rótulos visíveis nos campos. A ação principal usa verde e um rótulo explícito para ser identificada também sem depender da cor.',
    exemploVisual: {
        arquivo: 'prototipos-stockmanager.svg',
        titulo: 'Figura 04 - Protótipos do StockManager',
        alternativa: 'Dois protótipos do StockManager. A tela web lista produtos e saldos com campo de busca. A tela mobile mostra o saldo, o campo de quantidade e o botão Confirmar saída.',
        legenda: 'À esquerda, consulta de estoque no sistema web. À direita, registro de saída no celular.',
    },
    ferramentas: ['Figma', 'TinkerCad', 'Paint'],
};
