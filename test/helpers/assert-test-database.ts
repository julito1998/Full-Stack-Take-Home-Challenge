/**
 * Guard de seguridad: los tests limpian tablas, así que solo pueden correr
 * contra una base cuyo nombre termine en "_test" (ver .env.test).
 */
export function assertTestDatabase(): void {
    const database = process.env.POSTGRES_DB ?? ''
    if (!database.endsWith('_test')) {
        throw new Error(
            `Los tests solo pueden usar una base "*_test" y POSTGRES_DB="${database}". ` +
                'Ejecútalos con "npm test" para cargar .env.test.'
        )
    }
}
