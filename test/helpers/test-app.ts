import { INestApplication } from '@nestjs/common'
import { Test } from '@nestjs/testing'
import { DataSource } from 'typeorm'
import { AppModule } from '../../src/app.module.js'
import { assertTestDatabase } from './assert-test-database.js'

export interface TestContext {
    app: INestApplication
    dataSource: DataSource
}

/** Corre en todos los tests de integración en los metodos:
 * beforeAll y afterAll, para levantar y cerrar la app completa (AppModule) conectada a la base de testing.
 * Levanta la app completa (AppModule) conectada a la base de testing.
 */
export async function createTestApp(): Promise<TestContext> {
    assertTestDatabase()

    const moduleRef = await Test.createTestingModule({
        imports: [AppModule],
    }).compile()

    const app = moduleRef.createNestApplication()
    await app.init()

    return { app, dataSource: app.get(DataSource) }
}

/** Vacía todas las tablas de las entidades y reinicia los ids. */
export async function cleanDatabase(dataSource: DataSource): Promise<void> {
    assertTestDatabase()

    const tables = dataSource.entityMetadatas
        .map((metadata) => `"${metadata.tableName}"`)
        .join(', ')
    await dataSource.query(`TRUNCATE ${tables} RESTART IDENTITY CASCADE`)
}
