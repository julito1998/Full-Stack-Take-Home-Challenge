import { ErrorDominio, TipoErrorDominio } from './error-dominio.error.js'

/** Error de dominio: los datos no cumplen una regla de negocio (no es un problema de formato del body). */
export abstract class DatosInvalidosError extends ErrorDominio {
    readonly tipo = TipoErrorDominio.Invalido
}
