import resumo from './resumo.js';
import palavrasChave from './palavras-chave.js';
import introducao from './introducao.js';
import justificativa from './justificativa.js';
import objetivos from './objetivos.js';
import objetivoGeral from './objetivo-geral.js';
import objetivosEspecificos from './objetivos-especificos.js';
import revisaoLiteratura from './revisao-literatura.js';
import topicosEnvolvidos from './topicos-envolvidos.js';
import comparativoTecnologias from './comparativo-tecnologias.js';
import materiaisMetodos from './materiais-metodos.js';
import coletaRequisitos from './coleta-requisitos.js';
import requisitos from './requisitos.js';
import requisitosFuncionais from './requisitos-funcionais.js';
import requisitosNaoFuncionais from './requisitos-nao-funcionais.js';
import metodologia from './metodologia.js';
import casosDeUso from './casos-de-uso.js';
import der from './der.js';
import arquiteturaSoftware from './arquitetura-software.js';
import designInterfaceUsuario from './design-interface-usuario.js';
import resultadosDiscussao from './resultados-discussao.js';
import perspectivasFuturas from './perspectivas-futuras.js';
import consideracoesFinais from './consideracoes-finais.js';
import referenciasBibliograficas from './referencias-bibliograficas.js';
import orientacoesGerais from './orientacoes-gerais.js';

export const topicos = [
    resumo,
    palavrasChave,
    introducao,
    justificativa,
    objetivos,
    objetivoGeral,
    objetivosEspecificos,
    revisaoLiteratura,
    topicosEnvolvidos,
    comparativoTecnologias,
    materiaisMetodos,
    coletaRequisitos,
    requisitos,
    requisitosFuncionais,
    requisitosNaoFuncionais,
    metodologia,
    casosDeUso,
    der,
    arquiteturaSoftware,
    designInterfaceUsuario,
    resultadosDiscussao,
    perspectivasFuturas,
    consideracoesFinais,
    referenciasBibliograficas,
];

export const secoes = [
    orientacoesGerais,
    { identificador: 'identificacao', titulo: 'Identificação do projeto' },
    ...topicos,
];
