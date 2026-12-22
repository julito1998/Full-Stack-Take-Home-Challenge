import { CanalEnvio } from '../../envio/domain/canal-envio.enum.js'
import { Envio } from '../../envio/domain/envio.model.js'

/** Un envío asociado a una notificación, con el canal por el que se envía. */
export interface NotificacionEnvio {
    readonly id: number
    readonly canal: CanalEnvio
    readonly envio: Envio
}

/** Datos públicos del usuario que creó la notificación (sin password). */
export interface CreadorNotificacion {
    readonly id: number
    readonly nombre: string
    readonly email: string
}

/** Modelo de dominio de una notificación. No depende de TypeORM. */
export class Notificacion {
    readonly id: number
    readonly titulo: string
    readonly contenido: string
    readonly fechaCreacion: Date
    readonly creadoPor?: CreadorNotificacion
    readonly envios?: NotificacionEnvio[]

    constructor(datos: Notificacion) {
        this.id = datos.id
        this.titulo = datos.titulo
        this.contenido = datos.contenido
        this.fechaCreacion = datos.fechaCreacion
        this.creadoPor = datos.creadoPor
        this.envios = datos.envios
    }
}
