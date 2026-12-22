import { Envio } from './envio.model.js'

/** El estado no se informa: nace PENDIENTE (default de la BD) y lo cambia la lógica de envío. */
export type NuevoEnvio = Pick<Envio, 'remitente' | 'mensaje' | 'destinatario'> &
    Partial<Pick<Envio, 'numero' | 'fecha'>>

export type CambiosEnvio = {
    -readonly [
        K in 'remitente' | 'mensaje' | 'destinatario' | 'numero' | 'fecha'
    ]?: Envio[K]
}

/**
 * Contrato de persistencia de envíos. Clase abstracta para que sirva también
 * como token de inyección de Nest.
 *
 * No lanza errores de "no encontrado": devuelve null o false y la decisión
 * la toma el service.
 */
export abstract class EnvioRepository {
    abstract findAll(page: number, limit: number): Promise<Envio[]>
    abstract findById(id: number): Promise<Envio | null>
    abstract exists(id: number): Promise<boolean>
    abstract create(datos: NuevoEnvio): Promise<void>
    abstract update(id: number, cambios: CambiosEnvio): Promise<boolean>
    abstract delete(id: number): Promise<boolean>
}
