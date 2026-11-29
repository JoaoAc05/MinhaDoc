export class FalhaHttp extends Error {
    constructor(status, codigo, consumida = false) {
        super(codigo);
        this.status = status;
        this.consumida = consumida;
    }
}

export async function lerJsonLimitado(mensagem, limite, erroTamanho, erroJson) {
    if (Number(mensagem.headers.get('content-length')) > limite) throw erroTamanho;
    const leitor = mensagem.body?.getReader();
    if (!leitor) throw erroJson;
    const decodificador = new TextDecoder('utf-8', { fatal: true });
    let recebido = 0;
    let conteudo = '';
    try {
        while (true) {
            const { done, value } = await leitor.read();
            if (done) break;
            recebido += value.byteLength;
            if (recebido > limite) {
                void leitor.cancel().catch(() => {});
                throw erroTamanho;
            }
            conteudo += decodificador.decode(value, { stream: true });
        }
        return JSON.parse(conteudo + decodificador.decode());
    } catch (erro) {
        if (erro === erroTamanho) throw erro;
        throw erroJson;
    } finally {
        leitor.releaseLock();
    }
}
