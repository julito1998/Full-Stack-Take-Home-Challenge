// Se ejecuta antes de CADA archivo de test (setupFilesAfterEnv).
// Solo contiene lo que es común a todos los tests.
import { assertTestDatabase } from './test/helpers/assert-test-database.js'

// Si alguien ejecuta `jest` sin cargar .env.test, falla antes de tocar la base.
assertTestDatabase()

// Las operaciones contra la base son más lentas que los tests unitarios.
jest.setTimeout(30_000)
