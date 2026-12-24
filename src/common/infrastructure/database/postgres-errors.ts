import { QueryFailedError } from 'typeorm'

/**
 * Códigos SQLSTATE de Postgres que la aplicación sabe traducir.
 * Fuente: https://www.postgresql.org/docs/current/errcodes-appendix.html
 */
export enum CodigoPostgres {
    /** Borrar una fila referenciada por una FK con ON DELETE RESTRICT. */
    RestrictViolation = '23001',
    UniqueViolation = '23505',
    ForeignKeyViolation = '23503',
    CheckViolation = '23514',
    QueryCanceled = '57014',
}

/** Qué error lanzar en lugar del de Postgres, según su código. */
export type TraduccionesPostgres = Partial<Record<CodigoPostgres, Error>>

/** Devuelve el código SQLSTATE de un error de Postgres, si lo tiene. */
export function getCodigoPostgres(error: unknown): string | undefined {
    if (!(error instanceof QueryFailedError)) return undefined
    return (error.driverError as { code?: string }).code
}

/**
 * Traduce un error de Postgres al error que indique `traducciones` para su
 * código. Si el código no tiene traducción (o no es un error de Postgres),
 * devuelve el error original.
 */
export function traducirErrorPostgres(
    error: unknown,
    traducciones: TraduccionesPostgres
): unknown {
    return traducciones[getCodigoPostgres(error) as CodigoPostgres] ?? error
}
