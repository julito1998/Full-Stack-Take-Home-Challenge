import { Notificacion } from './notificacion.model.js'

export type NuevaNotificacion = Pick<
    Notificacion,
    'titulo' | 'contenido' | 'canal'
> & { usuarioId: number }

export type CambiosNotificacion = {
    -readonly [K in 'titulo' | 'contenido' | 'canal']?: Notificacion[K]
}

export abstract class NotificacionRepository {
    abstract findAll(page: number, limit: number): Promise<Notificacion[]>
    abstract findById(id: number): Promise<Notificacion | null>
    abstract create(datos: NuevaNotificacion): Promise<void>
    abstract update(id: number, cambios: CambiosNotificacion): Promise<boolean>
    abstract delete(id: number): Promise<boolean>
}