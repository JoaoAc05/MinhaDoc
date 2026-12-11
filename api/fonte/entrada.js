import { chaveGeminiValida, ETAPAS, LIMITE_CONTEUDO_AVALIACAO, objeto, texto } from '../../compartilhado/contrato.js';
import { topicos } from '../../fonte/secoes/indice.js';
import { lerConteudo } from '../../fonte/servicos/formato-projeto.js';
import { FalhaHttp } from './http.js';
import { rubricas } from './criterios/indice.js';

const CAMPOS = ['identificadorSecao', 'tituloProjeto', 'etapaProjeto', 'conteudo', 'tokenVerificacao'];

export function validarEntrada(dados) {
    const invalida = new FalhaHttp(400, 'entrada-invalida');
    const teste = dados?.operacao === 'testar-conexao';
    const temChave = Object.hasOwn(dados ?? {}, 'chaveGemini');
    const campos = teste ? ['operacao', 'tokenVerificacao', 'chaveGemini']
        : temChave ? [...CAMPOS, 'chaveGemini'] : CAMPOS;
    if (!objeto(dados, campos)) throw invalida;
    const { identificadorSecao, tituloProjeto, etapaProjeto, tokenVerificacao, chaveGemini } = dados;
    if (temChave && !chaveGeminiValida(chaveGemini)) throw new FalhaHttp(400, 'chave-invalida');
    if (!texto(tokenVerificacao, 2048) || !tokenVerificacao.trim()) throw invalida;
    if (teste) return { tokenVerificacao, chaveGemini, teste };
    if (typeof identificadorSecao !== 'string' || !Object.hasOwn(rubricas, identificadorSecao)
        || !texto(tituloProjeto, 400) || !ETAPAS.includes(etapaProjeto)) throw invalida;
    const secao = topicos.find((item) => item.identificador === identificadorSecao);
    let conteudo;
    try {
        conteudo = lerConteudo(dados.conteudo, secao);
    } catch {
        throw invalida;
    }
    const valores = typeof conteudo === 'string' ? [conteudo]
        : conteudo.flatMap((item) => typeof item === 'string' ? [item] : Object.values(item));
    if (!valores.some((valor) => valor.trim())) throw invalida;
    if (JSON.stringify(conteudo).length > LIMITE_CONTEUDO_AVALIACAO) throw new FalhaHttp(413, 'conteudo-extenso');
    return { tokenVerificacao, chaveGemini, consulta: { identificadorSecao, tituloProjeto, etapaProjeto, conteudo } };
}
