import {
    Notificacion,
    NotificacionEnvio,
} from '../models/notificacion.model.js' 

export type NuevaNotificacion = Pick<Notificacion, 'titulo' | 'contenido'> & {
    creadoPorIdUsuario: number
}

export type CambiosNotificacion = {
    -readonly [K in 'titulo' | 'contenido']?: Notificacion[K]
}

export abstract class NotificacionRepository {
    abstract findAll(page: number, limit: number): Promise<Notificacion[]>
    abstract findById(id: number): Promise<Notificacion | null>
    abstract exists(id: number): Promise<boolean>
    abstract create(datos: NuevaNotificacion): Promise<void>
    abstract update(id: number, cambios: CambiosNotificacion): Promise<boolean>
    abstract delete(id: number): Promise<boolean>
    abstract findEnvios(id: number): Promise<NotificacionEnvio[]>
    /** Quita la asociación `idAsociacion` si pertenece a la notificación `id`. */
    abstract desasociarEnvio(id: number, idAsociacion: number): Promise<boolean>
}
