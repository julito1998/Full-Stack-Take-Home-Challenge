import { ErrorDominio, TipoErrorDominio } from "./error-dominio.error.js";

/** Error de dominio: el recurso pedido no existe. */
export abstract class RecursoNoEncontradoError extends ErrorDominio {
    readonly tipo = TipoErrorDominio.NoEncontrado
}
