import { EstadoEnvio } from '../enums/estado-envio.enum.js'

/**
 * Contrato de la estrategia de envío (EnvioEmail, EnvioSMS, EnvioNotificacionInterna).
 * `ejecutarStrategyEnvio` corre el flujo completo: validar, registrar y enviar.
 */
export interface EnvioInterface {
    remitente: string
    destinatario: string
    mensaje: string
    estado: EstadoEnvio
    ejecutarStrategyEnvio(): Promise<void>
    validar(): Promise<void>
    registrar(): Promise<void>
    enviar(): Promise<void>
}
