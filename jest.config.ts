/** @jest-config-loader ts-node */
import { defineConfig } from 'jest'

export default defineConfig({
    verbose: true,
    setupFilesAfterEnv: ['<rootDir>/setup-jest.ts'],
    setupFiles: [
        'dotenv/config'
    ],
    collectCoverageFrom: ['**/*.{ts, js}'],
    coverageDirectory: 'test/coverage',
    coveragePathIgnorePatterns: [
        '<rootDir>/dist/',
        '<rootDir>/node_modules/',
        '<rootDir>/test/',
    ],
    maxConcurrency: 1,
    maxWorkers: 1,
    moduleFileExtensions: ['ts', 'js', 'json', 'node'],
    modulePathIgnorePatterns: [
        '<rootDir>/dist/',
        '<rootDir>/node_modules/',
        '<rootDir>/test/',
    ],
    modulePaths: ['<rootDir>/src/'],
    reporters: [
        'default',
        /**[
            'jest-junit',
            { outputDirectory: 'test/reports', outputName: 'report.xml' },
        ],**/
    ],
    resetMocks: true,
    restoreMocks: true,
    rootDir: '.',
    
})
