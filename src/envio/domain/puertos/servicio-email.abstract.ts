export interface Email {
    de: string
    para: string
    asunto: string
    cuerpo: string
}

/**
 * Puerto para enviar emails. Es una clase abstracta para que sirva también
 * como token de inyección de Nest. Hoy lo implementa un mock.
 */
export abstract class ServicioEmail {
    abstract enviar(email: Email): Promise<void>
}
