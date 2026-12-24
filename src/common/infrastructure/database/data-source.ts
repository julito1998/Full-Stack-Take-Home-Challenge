import 'reflect-metadata'
import { DataSource } from 'typeorm'
import { databaseConfig } from './database.config.js'

// DataSource usado solo por el CLI de TypeORM (migraciones).
// Se ejecuta sobre el código compilado (dist/), por eso las migraciones son *.js.
export default new DataSource({
    ...databaseConfig,
    migrations: ['dist/common/infrastructure/database/migrations/*.js'],
})
