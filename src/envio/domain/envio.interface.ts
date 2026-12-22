export enum EstadoEnvio {
    PENDIENTE = 'PENDIENTE',
    VALIDADO = 'VALIDADO',
    REGISTRADO = 'REGISTRADO',
    ENVIADO = 'ENVIADO',
}

/** Contrato de la estrategia de envío (EnvioEmail, EnvioSMS, EnvioNotificacionInterna). */
export interface EnvioInterface {
    remitente: string
    destinatario: string
    mensaje: string
    estado: EstadoEnvio
    validar(): void
    registrar(): void
    enviar(): void
}
