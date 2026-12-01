import { visaoGeral } from '../conteudos/inteligencia-artificial/visao-geral.js';
import { aprendizagem } from '../conteudos/inteligencia-artificial/aprendizagem.js';
import { prompts } from '../conteudos/inteligencia-artificial/prompts.js';
import { limitacoesCuidados } from '../conteudos/inteligencia-artificial/limitacoes-cuidados.js';
import { documentacao } from '../conteudos/inteligencia-artificial/documentacao.js';

const ID_IA = 'inteligencia-artificial';

export const inteligenciaArtificial = {
    id: ID_IA,
    titulo: 'Inteligência artificial',
    rota: (id) => '#/' + ID_IA + (id && id !== visaoGeral.id ? '/' + id : ''),
    paginas: [visaoGeral, aprendizagem, limitacoesCuidados, prompts, documentacao],
};
