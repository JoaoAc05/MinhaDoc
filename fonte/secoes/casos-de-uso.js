export default {
    identificador: "casos-de-uso",
    numero: "3.4",
    titulo: "Casos de Uso",
    tipo: "orientacao",
    descricao: "Modele as interações relevantes entre atores e sistema.",
    orientacao: "Use UML e descreva atores, fluxo principal e alternativas relevantes.",
    exemplo: "Caso de uso: Registrar saída. Ator principal: estoquista. Pré-condição: produto cadastrado. No fluxo principal, o estoquista seleciona o produto, informa a quantidade e confirma. O sistema verifica o saldo, registra a saída e apresenta o saldo atualizado. No fluxo alternativo, se o saldo for insuficiente, o sistema exibe o aviso e mantém o saldo anterior. O gerente usa o caso de uso Consultar relatórios para acompanhar as movimentações.",
    exemploVisual: {
        arquivo: 'casos-de-uso-stockmanager.svg',
        titulo: 'Figura 01 - Ilustração do Caso de Uso',
        alternativa: 'Os atores Estoquista e Gerente ficam fora do StockManager. Ambos consultam o saldo. O Estoquista registra saídas e o Gerente consulta relatórios.',
        legenda: 'O retângulo delimita o sistema. As linhas ligam cada ator aos casos de uso que ele executa. Consultar saldo é um caso de uso compartilhado pelos dois atores.',
    },
    secaoPrincipal: "materiais-metodos",
    ferramentas: ["Lucidchart", "Whimsical", "Draw.io"],
};
