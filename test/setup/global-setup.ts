import 'dotenv/config'
import { execSync } from 'node:child_process'

// Corre una sola vez antes de todos los archivos de test: deja la base de
// testing con el esquema al día.
//
// globalSetup se ejecuta fuera del sistema de módulos de Jest (no aplica el
// moduleNameMapper de los imports ".js"), por eso no importa código de src/.
// En su lugar usa el mismo script que usas en desarrollo. Hereda
// DOTENV_CONFIG_PATH, así que las migraciones se aplican sobre la base de test.
export default function globalSetup(): void {
    const database = process.env.POSTGRES_DB ?? ''
    // Mismo guard que test/helpers/assert-test-database.ts.
    if (!database.endsWith('_test')) {
        throw new Error(
            `Los tests solo pueden usar una base "*_test" y POSTGRES_DB="${database}". ` +
                'Ejecútalos con "npm test" para cargar .env.test.'
        )
    }

    execSync('npm run migration:run', { stdio: 'inherit' })
}
