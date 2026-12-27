import { CanalEnvio } from '../enums/canal-envio.enum.js'
import { EstadoEnvio } from '../enums/estado-envio.enum.js'
import { EnvioInterface } from './envio.interface.js'
import { EnvioRepository } from '../puertos/envio.repository.abstract.js'
import { EnvioNoEntregadoError } from '../errors/envio-no-entregado.error.js'
// import { DatosEnvioInvalidosError } from '../errors/datos-envio-invalidos.error.js'

/** Datos con los que se arma una estrategia de envío. */
export interface DatosEstrategiaEnvio {
    idNotificacion: number
    remitente: string
    destinatario: string
    mensaje: string
    /** Título de la notificación (el email lo usa como asunto). */
    asunto: string
    /** Contenido de la notificación, sin el título (SMS limita su largo). */
    contenido: string
    numero?: string
    fecha?: Date
}

/**
 * Base de las estrategias de envío. `ejecutarStrategyEnvio` es el flujo común
 * (validar, registrar, enviar); cada canal define sus reglas (`validarCanal`)
 * y cómo entrega t enviarCanal`).
 */
export abstract class EnvioBase implements EnvioInterface {
    readonly remitente: string
    readonly destinatario: string
    readonly mensaje: string
    estado = EstadoEnvio.PENDIENTE

    protected readonly idNotificacion: number
    protected readonly asunto: string
    private idEnvio?: number

    protected abstract readonly canal: CanalEnvio

    constructor(
        datos: DatosEstrategiaEnvio,
        protected readonly envioRepository: EnvioRepository
    ) {
        this.idNotificacion = datos.idNotificacion
        this.remitente = datos.remitente
        this.destinatario = datos.destinatario
        this.mensaje = datos.mensaje
        this.asunto = datos.asunto
    }

    async ejecutarStrategyEnvio(): Promise<void> {
        await this.validar()
        await this.registrar()
        await this.enviar()
    }

    async validar(): Promise<void> {
        await this.validarCanal()
        this.estado = EstadoEnvio.VALIDADO
    }

    async registrar(): Promise<void> {
        this.idEnvio =  await this.registrarCanal()
        this.estado = EstadoEnvio.REGISTRADO
    }

    async enviar(): Promise<void> {
        try {
            await this.enviarCanal()
        } catch {
            throw new EnvioNoEntregadoError(this.canal)
        }
        await this.envioRepository.cambiarEstado(
            this.idEnvio!,
            EstadoEnvio.ENVIADO
        )
        this.estado = EstadoEnvio.ENVIADO
    }

    /** Reglas propias del canal. Lanza un error de dominio si el envío no es válido. */
    protected abstract validarCanal(): Promise<void>

    protected abstract registrarCanal(): Promise<number>

    /** Entrega el mensaje por el canal. Lanza si el proveedor falla. */
    protected abstract enviarCanal(): Promise<void>

    protected setIdEnvio(idEnvio: number) {
        this.idEnvio = idEnvio
    }
}
