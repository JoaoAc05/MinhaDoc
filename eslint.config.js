import globals from 'globals';

export default [
    { ignores: ['**/dist/', '**/dist-api/', '**/.wrangler/'] },
    {
        files: ['**/*.js'],
        languageOptions: { globals: globals.browser },
        rules: {
            'no-unused-vars': 'error',
            'no-undef': 'error',
            'no-unreachable': 'error',
            'no-duplicate-imports': 'error',
            'no-empty': 'error',
            eqeqeq: 'error',
        },
    },
];
