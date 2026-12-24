import { ErrorDominio, TipoErrorDominio } from './error-dominio.error.js'

/** Error de dominio: el recurso no se puede borrar porque otro recurso depende de él. */
export abstract class RecursoEnUsoError extends ErrorDominio {
    readonly tipo = TipoErrorDominio.EnUso
}
