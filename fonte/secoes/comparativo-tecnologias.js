export default {
    identificador: "comparativo-tecnologias",
    numero: "2.2",
    titulo: "Comparativo de Tecnologias",
    tipo: "texto",
    limiteTexto: 64_000,
    descricao: "Compare alternativas com critérios pertinentes ao projeto.",
    orientacao: "Escreva em texto corrido. Organize os parágrafos por decisão, aplique os mesmos critérios às alternativas e sustente a escolha com evidências de documentação ou artigos.",
    exemplo: "A equipe comparou SQLite local e PostgreSQL centralizado para armazenar as movimentações do StockManager. Os critérios foram o acesso aos mesmos registros pelo sistema web e pelo aplicativo, além da possibilidade de registrar a saída e atualizar o saldo em uma única transação. A opção local atenderia um protótipo isolado, mas exigiria uma estratégia adicional de sincronização. Para o cenário proposto, escolheu-se o PostgreSQL, acessado pela API. Na documentação final, vincule cada afirmação sobre as tecnologias à fonte consultada.",
    secaoPrincipal: "revisao-literatura",
};
