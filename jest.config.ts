/** @jest-config-loader ts-node */
import { defineConfig } from 'jest'

export default defineConfig({
    verbose: true,
    rootDir: '.',
    // Unitarios: junto al código (src/**/x.spec.ts).
    // Integración: test/integration/<modulo>/x.integration.spec.ts
    testMatch: [
        '<rootDir>/src/**/*.spec.ts',
        '<rootDir>/test/integration/**/*.integration.spec.ts',
    ],
    // El proyecto es ESM ("type": "module") y los imports llevan extensión .js.
    // Los tests corren como CommonJS: ts-jest transpila sin chequear tipos
    // (los tipos los valida `tsc`/`nest build`) y el mapper quita el ".js".
    transform: {
        '^.+\\.ts$': [
            'ts-jest',
            {
                tsconfig: {
                    isolatedModules: true,
                    module: 'commonjs',
                    target: 'ES2023',
                    esModuleInterop: true,
                    experimentalDecorators: true,
                    emitDecoratorMetadata: true,
                },
            },
        ],
    },
    moduleNameMapper: {
        '^(\\.{1,2}/.*)\\.js$': '$1',
    },
    // dotenv/config lee DOTENV_CONFIG_PATH (definido en los scripts de test).
    setupFiles: ['dotenv/config'],
    setupFilesAfterEnv: ['<rootDir>/setup-jest.ts'],
    // Corre una sola vez antes de todos los tests: aplica las migraciones.
    globalSetup: '<rootDir>/test/setup/global-setup.ts',
    collectCoverageFrom: ['src/**/*.ts', '!src/common/infrastructure/database/migrations/**', '!src/main.ts'],
    coverageDirectory: 'test/coverage',
    coveragePathIgnorePatterns: [
        '<rootDir>/dist/',
        '<rootDir>/node_modules/',
        '<rootDir>/test/',
    ],
    // Los tests de integración comparten una sola base de datos.
    maxConcurrency: 1,
    maxWorkers: 1,
    moduleFileExtensions: ['ts', 'js', 'json', 'node'],
    modulePathIgnorePatterns: ['<rootDir>/dist/', '<rootDir>/node_modules/'],
    reporters: ['default'],
    resetMocks: true,
    restoreMocks: true,
})
