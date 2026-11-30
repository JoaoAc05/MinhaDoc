import { cwd } from 'node:process';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ command, mode }) => {
    const ambiente = loadEnv(mode, cwd());
    const endpoint = ambiente.VITE_API_VALIDACAO_URL?.trim() ?? '';
    const chaveSite = ambiente.VITE_TURNSTILE_SITE_KEY?.trim() ?? '';
    let origemApi;
    if (endpoint || chaveSite) {
        const url = URL.parse(endpoint);
        if (!endpoint.startsWith('https://') || !url || url.pathname !== '/validar'
            || url.username || url.password || url.href !== url.origin + '/validar') {
            throw new Error('VITE_API_VALIDACAO_URL deve conter apenas a URL HTTPS do Worker terminada em /validar.');
        }
        if (!/^[\w-]+$/.test(chaveSite)) {
            throw new Error('VITE_TURNSTILE_SITE_KEY deve conter apenas a chave pública (Site Key) do Turnstile.');
        }
        origemApi = url.origin;
    }

    return {
        base: './',
        plugins: [{
            name: 'politica-de-conteudo',
            transformIndexHtml(html) {
                const conexoes = [];
                if (command === 'serve') conexoes.push('ws://127.0.0.1:*');
                if (origemApi) {
                    conexoes.push(origemApi);
                    html = html.replace("script-src 'self'", "script-src 'self' https://challenges.cloudflare.com")
                        .replace('frame-src https://www.youtube-nocookie.com',
                            'frame-src https://www.youtube-nocookie.com https://challenges.cloudflare.com');
                }
                return conexoes.length ? html.replace("connect-src 'none'", 'connect-src ' + conexoes.join(' ')) : html;
            },
        }],
        test: {
            environment: 'jsdom',
            include: ['testes/**/*.test.js', 'api/testes/**/*.test.js'],
        },
    };
});
