import { NotificacionEntity } from './notificacion.entity.js'
import { NotificacionCanalEnvioEntity } from './notificacion-canal-envio.entity.js'
import {
    Notificacion,
    NotificacionEnvio,
} from '../../domain/models/notificacion.model.js'
import { toEnvio } from '../../../envio/infrastructure/typeorm/envio-entity.mapper.js'

export function toNotificacionEnvio(
    entity: NotificacionCanalEnvioEntity
): NotificacionEnvio {
    return {
        id: entity.id,
        canal: entity.canal,
        envio: toEnvio(entity.envio),
    }
}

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
        envios: entity.canalesEnvio?.map(toNotificacionEnvio),
    })
}
