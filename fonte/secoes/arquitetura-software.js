export default {
    identificador: "arquitetura-software",
    numero: "3.6",
    titulo: "Arquitetura de Software",
    tipo: "orientacao",
    descricao: "Apresente os componentes do sistema e como eles se comunicam.",
    orientacao: "Represente interfaces, API, banco de dados e serviços quando aplicáveis. Explique a responsabilidade e as conexões entre eles.",
    exemplo: "O gerente consulta relatórios pelo sistema web no GitHub Pages, e o estoquista registra saídas pelo aplicativo instalado no celular. Ambos enviam solicitações HTTPS à API na Vercel. A API valida o saldo e consulta ou altera registros no PostgreSQL hospedado no Supabase. Por exemplo, para registrar uma saída, a API lê o saldo, cria a movimentação e atualiza o produto na mesma transação.",
    exemploVisual: {
        arquivo: 'arquitetura-stockmanager.svg',
        titulo: 'Figura 03 - Arquitetura do StockManager',
        alternativa: 'O sistema web no GitHub Pages e o aplicativo no celular usam HTTPS para acessar a API na Vercel. A API executa as operações de criar, ler, atualizar e excluir no PostgreSQL hospedado no Supabase.',
        legenda: 'Neste exemplo, o sistema web fica no GitHub Pages, a API na Vercel e o banco relacional PostgreSQL no Supabase. O aplicativo roda no celular. A API atende as duas interfaces e concentra as operações CRUD no banco.',
    },
    secaoPrincipal: "materiais-metodos",
    ferramentas: ["Lucidchart", "Whimsical", "Draw.io"],
};
