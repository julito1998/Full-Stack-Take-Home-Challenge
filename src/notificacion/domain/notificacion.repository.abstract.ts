import { Notificacion } from './notificacion.model.js'

/** Datos para crear una notificación. */
export type NuevaNotificacion = Pick<
    Notificacion,
    'titulo' | 'contenido' | 'canal'
> & { usuarioId: number }

/**
 * Campos que se pueden modificar después de crear la notificación. Sin
 * readonly para que el service pueda armarlo campo por campo.
 */
export type CambiosNotificacion = {
    -readonly [K in 'titulo' | 'contenido' | 'canal']?: Notificacion[K]
}

/**
 * Contrato de persistencia de notificaciones. El service depende de esta
 * clase, no de TypeORM. Es una clase abstracta (y no una interface) para que
 * sirva también como token de inyección de Nest.
 *
 * No lanza errores de "no encontrado": devuelve null o false y la decisión
 * la toma el service.
 */
export abstract class NotificacionRepository {
    abstract findAll(page: number, limit: number): Promise<Notificacion[]>

    abstract findById(id: number): Promise<Notificacion | null>

    /** Lanza UsuarioNoEncontradoError si el usuario no existe. */
    abstract create(datos: NuevaNotificacion): Promise<void>

    /** Aplica los cambios. Devuelve false si la notificación no existe. */
    abstract update(id: number, cambios: CambiosNotificacion): Promise<boolean>

    /** Devuelve false si la notificación no existe. */
    abstract delete(id: number): Promise<boolean>
}
