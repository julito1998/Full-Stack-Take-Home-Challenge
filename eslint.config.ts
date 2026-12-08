import js from '@eslint/js'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import { defineConfig } from 'eslint/config'
import jestPlugin from 'eslint-plugin-jest'
import eslintConfigPrettier from 'eslint-config-prettier/flat'
import typeScriptParser from '@typescript-eslint/parser'

export default defineConfig([
    {
        files: ['**/*.{js,ts}'],
        plugins: { '@typescript-eslint': tseslint.plugin, jest: jestPlugin },
        extends: [
            js.configs.recommended,
            tseslint.configs.recommended,
            eslintConfigPrettier,
        ],

        languageOptions: {
            globals: { ...globals.node, ...globals.jest },
            parser: typeScriptParser,
            parserOptions: {
                projectService: true,
            },
        },

        ignores: ['**/node_modules/**', '**/dist/**', '**/coverage/**'],

        rules: {
            '@typescript-eslint/no-unused-vars': [
                'warn',
                { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
            ],
            '@typescript-eslint/no-explicit-any': 'error',
            '@typescript-eslint/interface-name-prefix': 'off',
            '@typescript-eslint/explicit-function-return-type': 'off',
            '@typescript-eslint/explicit-module-boundary-types': 'off',
        },
    },
    {
        // enable jest rules on test files
        files: ['test/**'],
        extends: [jestPlugin.configs['flat/recommended']],
    },
    tseslint.configs.recommended,
    //eslintConfigPrettier
])
