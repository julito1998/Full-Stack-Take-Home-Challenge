import { ErrorDominio, TipoErrorDominio } from './error-dominio.error.js'

/** Error de dominio: falló un servicio del que depende la operación (proveedor de email, SMS, etc.). */
export abstract class ServicioExternoError extends ErrorDominio {
    readonly tipo = TipoErrorDominio.FallaExterna
}
