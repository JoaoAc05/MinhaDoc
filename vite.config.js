import { defineConfig } from 'vite';

export default defineConfig({
    base: './',
    plugins: [{
        name: 'csp-desenvolvimento',
        apply: 'serve',
        transformIndexHtml(html) {
            return html.replace("connect-src 'none'", 'connect-src ws://127.0.0.1:*');
        },
    }],
    test: {
        environment: 'jsdom',
        include: ['testes/**/*.test.js'],
    },
});
