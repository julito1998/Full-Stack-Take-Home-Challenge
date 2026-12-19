import { ErrorDominio, TipoErrorDominio } from "./error-dominio.error.js";

/** Error de dominio: el recurso que se quiere crear choca con uno existente. */
export abstract class RecursoDuplicadoError extends ErrorDominio {
    readonly tipo = TipoErrorDominio.Duplicado
}
