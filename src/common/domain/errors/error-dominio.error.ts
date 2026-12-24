/** Qué le pasó al recurso, en términos del dominio (no de HTTP). */
export enum TipoErrorDominio {
    NoEncontrado = 'no-encontrado',
    Duplicado = 'duplicado',
    EnUso = 'en-uso',
    FallaExterna = 'falla-externa',
    Invalido = 'invalido',
}

/**
 * Base de los errores de dominio. No sabe nada de HTTP;
 * ErrorDominioFilter lo traduce a un código de estado según su `tipo`.
 * `campo` (opcional) indica el campo del body relacionado con el error.
 */
export abstract class ErrorDominio extends Error {
    abstract readonly tipo: TipoErrorDominio

    constructor(
        message: string,
        readonly campo?: string
    ) {
        super(message)
        this.name = new.target.name
    }
}
