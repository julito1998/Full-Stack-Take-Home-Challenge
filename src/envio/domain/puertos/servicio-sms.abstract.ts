export interface Sms {
    numero: string
    mensaje: string
}

/**
 * Puerto para enviar SMS. Es una clase abstracta para que sirva también
 * como token de inyección de Nest. Hoy lo implementa un mock.
 */
export abstract class ServicioSms {
    abstract enviar(sms: Sms): Promise<void>
}
