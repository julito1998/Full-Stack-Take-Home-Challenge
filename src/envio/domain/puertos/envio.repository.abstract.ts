import { Envio } from '../models/envio.model.js'
import { EstadoEnvio } from '../enums/estado-envio.enum.js'

/** Datos para registrar un envío ejecutado desde una notificación (con su estado y canal). */
export type EnvioARegistrar = Pick<
    Envio,
    | 'idNotificacion'
    | 'canal'
    | 'remitente'
    | 'mensaje'
    | 'destinatario'
    | 'estado'
> &
    Partial<Pick<Envio, 'numero' | 'fecha'>>

/**
 * Contrato de persistencia de envíos. Clase abstracta para que sirva también
 * como token de inyección de Nest.
 *
 * Un envío es parte de una notificación: solo se crea con `registrar` y se
 * borra junto con ella.
 *
 * No lanza errores de "no encontrado": devuelve null y la decisión la toma el
 * service.
 */
export abstract class EnvioRepository {
    abstract findAll(page: number, limit: number): Promise<Envio[]>
    abstract findById(id: number): Promise<Envio | null>
    abstract findByNotificacion(idNotificacion: number): Promise<Envio[]>
    /** Devuelve el id del envío. */
    abstract registrar(datos: EnvioARegistrar): Promise<number>
    abstract cambiarEstado(id: number, estado: EstadoEnvio): Promise<void>
}
