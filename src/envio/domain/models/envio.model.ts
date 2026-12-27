import { CanalEnvio } from '../enums/canal-envio.enum.js'
import { EstadoEnvio } from '../enums/estado-envio.enum.js'

/** Modelo de dominio de un envío. No depende de TypeORM. */
export class Envio {
    readonly id: number
    readonly idNotificacion: number
    readonly canal: CanalEnvio
    readonly remitente: string
    readonly mensaje: string
    readonly destinatario: string
    readonly estado: EstadoEnvio
    readonly numero: string | null
    readonly fecha: Date | null
    readonly fechaCreacion: Date

    constructor(datos: Envio) {
        this.id = datos.id
        this.idNotificacion = datos.idNotificacion
        this.canal = datos.canal
        this.remitente = datos.remitente
        this.mensaje = datos.mensaje
        this.destinatario = datos.destinatario
        this.estado = datos.estado
        this.numero = datos.numero
        this.fecha = datos.fecha
        this.fechaCreacion = datos.fechaCreacion
    }
}
