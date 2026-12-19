import { NotificacionEntity } from './notificacion.entity.js'
import { Notificacion } from '../../domain/notificacion.model.js'

export function toNotificacion(entity: NotificacionEntity): Notificacion {
    return new Notificacion({
        id: entity.id,
        titulo: entity.titulo,
        contenido: entity.contenido,
        canal: entity.canal,
        fechaCreacion: entity.fechaCreacion
    })
}