export default {
    identificador: "der",
    numero: "3.5",
    titulo: "Diagrama de Entidade e Relacionamento (DER)",
    tipo: "orientacao",
    descricao: "Modele os dados e as relações necessárias ao projeto.",
    orientacao: "Identifique entidades, atributos e relacionamentos. Inclua uma explicação breve sobre as cardinalidades.",
    exemplo: "Produto armazena a identificação, o nome e o saldo do item. Movimentação registra a quantidade e a data da retirada. Um produto pode ter zero ou várias movimentações (0..*), e cada movimentação pertence a exatamente um produto (1). A chave estrangeira id_produto em Movimentação estabelece esse vínculo.",
    exemploVisual: {
        arquivo: 'der-stockmanager.svg',
        titulo: 'Figura 02 - Diagrama de Entidade e Relacionamento',
        alternativa: 'O DER liga Produto a Movimentação. Um produto pode ter zero ou várias movimentações e cada movimentação pertence a um produto.',
        legenda: 'PK indica chave primária e FK, chave estrangeira. A FK id_produto em Movimentação aponta para a PK de Produto. A cardinalidade 0..* significa zero ou muitas movimentações.',
    },
    secaoPrincipal: "materiais-metodos",
    ferramentas: ["dbdiagram.io", "Miro"],
};
