import { NotificacionEntity } from './notificacion.entity.js'
import { Notificacion } from '../../domain/notificacion.model.js'

/** Convierte la entidad de TypeORM en el modelo de dominio. */
export function toNotificacion(entity: NotificacionEntity): Notificacion {
    return new Notificacion({
        id: entity.id,
        titulo: entity.titulo,
        contenido: entity.contenido,
        canal: entity.canal,
        fechaCreacion: entity.fechaCreacion
    })
}