import { Notificacion, NotificacionEnvio } from './notificacion.model.js'
import { CanalEnvio } from '../../envio/domain/canal-envio.enum.js'

export type NuevaNotificacion = Pick<Notificacion, 'titulo' | 'contenido'> & {
    creadoPorIdUsuario: number
}

export type CambiosNotificacion = {
    -readonly [K in 'titulo' | 'contenido']?: Notificacion[K]
}

export type NuevaAsociacionEnvio = { idEnvio: number; canal: CanalEnvio }

export abstract class NotificacionRepository {
    abstract findAll(page: number, limit: number): Promise<Notificacion[]>
    abstract findById(id: number): Promise<Notificacion | null>
    abstract exists(id: number): Promise<boolean>
    abstract create(datos: NuevaNotificacion): Promise<void>
    abstract update(id: number, cambios: CambiosNotificacion): Promise<boolean>
    abstract delete(id: number): Promise<boolean>
    abstract findEnvios(id: number): Promise<NotificacionEnvio[]>
    abstract asociarEnvio(
        id: number,
        datos: NuevaAsociacionEnvio
    ): Promise<void>
    /** Quita la asociación `idAsociacion` si pertenece a la notificación `id`. */
    abstract desasociarEnvio(id: number, idAsociacion: number): Promise<boolean>
}
