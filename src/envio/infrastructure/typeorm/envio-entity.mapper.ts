import { EnvioEntity } from './envio.entity.js'
import { Envio } from '../../domain/models/envio.model.js'

export function toEnvio(entity: EnvioEntity): Envio {
    return new Envio({
        id: entity.id,
        idNotificacion: entity.idNotificacion,
        canal: entity.canal,
        remitente: entity.remitente,
        mensaje: entity.mensaje,
        destinatario: entity.destinatario,
        estado: entity.estado,
        numero: entity.numero,
        fecha: entity.fecha,
        fechaCreacion: entity.fechaCreacion,
    })
}
