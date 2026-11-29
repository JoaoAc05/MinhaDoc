import { cwd } from 'node:process';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ command, mode }) => {
    const { VITE_API_VALIDACAO_URL: endpoint, VITE_TURNSTILE_SITE_KEY: siteKey } = loadEnv(mode, cwd());
    let origemApi;
    if (endpoint || siteKey) {
        if (!endpoint || !siteKey) throw new Error('Configure a URL da API e a chave pública do Turnstile juntas.');
        const url = new URL(endpoint);
        if (url.protocol !== 'https:' || url.pathname !== '/validar' || url.username
            || url.password || url.search || url.hash || !/^[\w-]+$/.test(siteKey)) {
            throw new Error('Use um endpoint HTTPS /validar e uma chave pública válida.');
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
