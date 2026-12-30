import js from '@eslint/js'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import { defineConfig } from 'eslint/config'
import jestPlugin from 'eslint-plugin-jest'
import eslintConfigPrettier from 'eslint-config-prettier/flat'
import typeScriptParser from '@typescript-eslint/parser'
import boundaries from 'eslint-plugin-boundaries'
import { ESLint } from 'eslint'


// Arquitectura hexagonal: las dependencias solo apuntan hacia adentro.
// Cada capa conoce su mismo nivel (de cualquier feature) y los niveles más internos:
//   infraestructura -> infraestructura, aplicacion, dominio
//   aplicacion      -> aplicacion, dominio
//   dominio         -> dominio
const CAPAS_INTERNAS = {
    infraestructura: ['infraestructura', 'aplicacion', 'dominio'],
    aplicacion: ['aplicacion', 'dominio'],
    dominio: ['dominio'],
} as const

export default defineConfig([
    {
        files: ['**/*.{js,ts}'],
        plugins: {
            '@typescript-eslint': tseslint.plugin,
            jest: jestPlugin,
        },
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

            //Todo: verificar que hacen estan reglas
            '@typescript-eslint/no-explicit-any': 'error', //evita poner "any" como tipo
            '@typescript-eslint/array-type': 'error', //evita poner "Array<type>" y obliga a poner "type[]"
            '@typescript-eslint/await-thenable': 'error', //evita poner "await" en algo que no es una promesa
            '@typescript-eslint/consistent-generic-constructors': [
                'error',
                'type-annotation',
            ], //Los argumentos de tipo que solo aparecen en el constructor no están permitidos. Ej incorrecto: const map = new Map<string, number>();
            'no-array-constructor': 'off', // No permitir constructores genéricos
            '@typescript-eslint/no-array-constructor': 'error', //Informar el error al escribir constructores genéricos
            '@typescript-eslint/no-array-delete': 'error', //Evita borrar elementos de un array usando el operador delete, ya que esto puede dejar "huecos" en el array y afectar su longitud. En su lugar, se recomienda usar métodos como splice() o filter() para eliminar elementos de un array.
            '@typescript-eslint/no-base-to-string': [
                'error',
                { checkUnknown: true },
            ], //Informa sobre valores convertidos a cadena que no son primitivos y no definen un método .toString() o toLocaleString() tambien con checkUnknown en true también se deben comprobar los valores de tipo unknown
            '@typescript-eslint/no-duplicate-enum-values': 'error', // Informa sobre valores duplicados en una enumeración. Esto ayuda a evitar confusiones y errores al trabajar con enumeraciones, ya que cada valor debe ser único.
            '@typescript-eslint/no-duplicate-type-constituents': 'error', // Informa sobre tipos duplicados en una unión o intersección. Esto ayuda a evitar confusiones y errores al trabajar con tipos, ya que cada tipo debe ser único.
            '@typescript-eslint/no-empty-object-type': 'error', // Informa sobre tipos de objeto vacíos. Esto ayuda a evitar confusiones y errores al trabajar con tipos de objeto, ya que un tipo de objeto vacío no tiene propiedades ni métodos.
            '@typescript-eslint/no-extra-non-null-assertion': 'error', // Informa sobre el uso de la aserción de no nulo (!!) en un valor que ya se ha verificado como no nulo. Esto ayuda a evitar confusiones y errores al trabajar con valores que ya se sabe que no son nulos.
            '@typescript-eslint/no-floating-promises': 'error', // Informa sobre promesas que no se manejan correctamente. Esto ayuda a evitar errores y comportamientos inesperados al trabajar con promesas, ya que las promesas deben manejarse adecuadamente para garantizar un flujo de control correcto.
            '@typescript-eslint/no-for-in-array': 'error', // Informa sobre el uso de bucles for...in en arrays. Esto ayuda a evitar errores y comportamientos inesperados al trabajar con arrays, ya que los bucles for...in iteran sobre las propiedades enumerables de un objeto, lo que puede incluir propiedades heredadas y no solo los índices del array.

            '@typescript-eslint/interface-name-prefix': 'off',
            '@typescript-eslint/explicit-function-return-type': 'off',
            '@typescript-eslint/explicit-module-boundary-types': 'off',
        },
    },
    {
        // Límites entre capas de la arquitectura hexagonal (solo código de src/)
        files: ['src/**/*.ts'],
        plugins: { boundaries: boundaries as unknown as ESLint.Plugin },
        settings: {
            // Resuelve los imports './x.js' a los archivos './x.ts' (module: nodenext)
            'import/resolver': {
                typescript: {
                    alwaysTryTypes: true,
                    project: './tsconfig.json',
                },
            },
            'boundaries/include': ['src/**/*.ts'],
            'boundaries/ignore': [
                'src/common/infrastructure/database/migrations/**',
            ],
            'boundaries/legacy-templates': false,
            'boundaries/elements': [
                // Capas de cada feature (usuario, notificacion, envio) y de common
                {
                    type: 'dominio',
                    pattern: 'src/*/domain',
                    capture: ['feature'],
                    partialMatch: false,
                },
                {
                    type: 'aplicacion',
                    pattern: 'src/*/application',
                    capture: ['feature'],
                    partialMatch: false,
                },
                {
                    type: 'infraestructura',
                    pattern: 'src/*/infrastructure',
                    capture: ['feature'],
                    partialMatch: false,
                },
            ],
            // Archivos sueltos que no viven dentro de una capa
            'boundaries/files': [
                // Raíz de composición de Nest: conecta todas las capas
                { pattern: 'src/*/*.module.ts', category: 'composicion' },
                { pattern: 'src/app.module.ts', category: 'composicion' },
                { pattern: 'src/main.ts', category: 'composicion' },
                { pattern: 'src/seed.ts', category: 'composicion' },
                // Variables de entorno: solo las lee infraestructura
                { pattern: 'src/config.ts', category: 'configuracion' },
            ],
        },
        rules: {
            'boundaries/dependencies': [
                'error',
                {
                    default: 'disallow',
                    // Un import a un archivo de src/ que no está clasificado también es error
                    checkUnknownLocals: true,
                    // Evalúa también los paquetes de npm, no solo los archivos de src/
                    checkAllOrigins: true,
                    message:
                        'Import no permitido: la capa de {{from.element.types}} ({{from.element.captured.feature}}) ' +
                        'no puede depender de ' +
                        '{{#if to.element.types}}la capa de {{to.element.types}} ({{to.element.captured.feature}})' +
                        '{{else}}"{{dependency.source}}", que no pertenece a ninguna capa{{/if}}. ' +
                        'Las dependencias deben apuntar hacia adentro: infraestructura → aplicación → dominio.',
                    policies: [
                        ...Object.entries(CAPAS_INTERNAS).map(
                            ([capa, permitidas]) => ({
                                from: { element: { type: capa } },
                                allow: {
                                    to: { element: { type: [...permitidas] } },
                                },
                            })
                        ),
                        {
                            from: { element: { type: 'infraestructura' } },
                            allow: {
                                to: { file: { categories: 'configuracion' } },
                            },
                        },
                        {
                            // Los *.module.ts, app.module.ts main.ts y seed.ts arman la app: pueden importar todo
                            from: { file: { categories: 'composicion' } },
                            allow: {
                                to: [
                                    { element: { type: '*' } },
                                    { file: { categories: '*' } },
                                ],
                            },
                        },
                        {
                            // Paquetes de npm y módulos de Node: permitidos en general...
                            allow: {
                                to: {
                                    module: { origin: ['external', 'core'] },
                                },
                            },
                        },
                        {
                            // el dominio, que no depende de librerías
                            from: { element: { type: 'dominio' } },
                            disallow: {
                                to: { module: { origin: 'external' } },
                            },
                            message:
                                'Import no permitido: el dominio ({{from.element.captured.feature}}) no puede depender ' +
                                'de la librería externa "{{dependency.source}}". ' +
                                'Usá código propio del dominio o definí un puerto que implemente infraestructura.',
                        },
                    ],
                },
            ],
        },
    },
    {
        // Los adaptadores de entrada pasan por la capa de aplicación: los
        // puertos de repositorio solo los toca la persistencia (typeorm).
        files: ['src/*/infrastructure/**/*.ts'],
        ignores: ['src/*/infrastructure/typeorm/**'],
        rules: {
            'no-restricted-imports': [
                'error',
                {
                    patterns: [
                        {
                            regex: '/domain/.+\\.repository\\.abstract(\\.js)?$',
                            message:
                                'Import no permitido: infraestructura no usa repositorios directo. ' +
                                'Pasá por un servicio de la capa de aplicación.',
                        },
                    ],
                },
            ],
        },
    },
    {
        // enable jest rules on test files
        files: ['test/**'],
        extends: [jestPlugin.configs['flat/recommended']],
    },
    tseslint.configs.recommended,
])
