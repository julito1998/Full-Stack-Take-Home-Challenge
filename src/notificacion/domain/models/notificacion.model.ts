import { CanalEnvio } from '../../../envio/domain/enums/canal-envio.enum.js'
import { Envio } from '../../../envio/domain/models/envio.model.js' 
import { EnvioInterface } from '../../../envio/domain/estrategias/envio.interface.js'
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

/** Datos con los que se construye una notificación. */
export interface DatosNotificacion {
    readonly id: number
    readonly titulo: string
    readonly contenido: string
    readonly fechaCreacion: Date
    readonly creadoPor?: CreadorNotificacion
    readonly envios?: NotificacionEnvio[]
}

/**
 * Modelo de dominio de una notificación. No depende de TypeORM.
 * Es el contexto del patrón Strategy: se le asigna la estrategia de envío
 * (EnvioEmail, EnvioSms, EnvioNotificacionInterna) y la ejecuta.
 */
export class Notificacion implements DatosNotificacion {
    readonly id: number
    readonly titulo: string
    readonly contenido: string
    readonly fechaCreacion: Date
    readonly creadoPor?: CreadorNotificacion
    readonly envios?: NotificacionEnvio[]
    private estrategiaEnvio?: EnvioInterface

    constructor(datos: DatosNotificacion) {
        this.id = datos.id
        this.titulo = datos.titulo
        this.contenido = datos.contenido
        this.fechaCreacion = datos.fechaCreacion
        this.creadoPor = datos.creadoPor
        this.envios = datos.envios
    }

    setStrategyEnvio(estrategia: EnvioInterface): void {
        this.estrategiaEnvio = estrategia
    }

    ejecutarStrategyEnvio(): Promise<void> {
        if (!this.estrategiaEnvio) {
            throw new Error('La notificación no tiene una estrategia de envío')
        }
        return this.estrategiaEnvio.ejecutarStrategyEnvio()
    }
}
