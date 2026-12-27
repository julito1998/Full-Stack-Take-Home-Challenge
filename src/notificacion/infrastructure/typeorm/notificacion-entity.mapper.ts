import { NotificacionEntity } from './notificacion.entity.js'
import { Notificacion } from '../../domain/models/notificacion.model.js'
import { toEnvio } from '../../../envio/infrastructure/typeorm/envio-entity.mapper.js'

export function toNotificacion(entity: NotificacionEntity): Notificacion {
    return new Notificacion({
        id: entity.id,
        titulo: entity.titulo,
        contenido: entity.contenido,
        fechaCreacion: entity.fechaCreacion,
        creadoPor: entity.creadoPor && {
            id: entity.creadoPor.id,
            nombre: entity.creadoPor.nombre,
            email: entity.creadoPor.email,
        },
        envios: entity.envios?.map(toEnvio),
    })
}
