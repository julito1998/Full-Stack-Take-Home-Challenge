import { Usuario } from "../models/usuario.model.js" 

export type NuevoUsuario = Pick<
    Usuario,
    'email' | 'password' | 'isActive' | 'nombre'
>

export type CambiosUsuario = {
    -readonly [K in 'password' | 'isActive' | 'nombre']?: Usuario[K]
}

/**
 * Contrato de persistencia de usuarios. El service depende de esta clase,
 * no de TypeORM. Es una clase abstracta (y no una interface) para que sirva
 * también como token de inyección de Nest.
 *
 * No lanza errores de "no encontrado": devuelve null o false y la decisión
 * la toma el service.
 */
export abstract class UsuarioRepository {
    abstract findAll(page: number, limit: number): Promise<Usuario[]>
    abstract findById(id: number): Promise<Usuario | null>
    abstract exists(id: number): Promise<boolean>
    /** Indica si hay un usuario activo con ese email (se compara en minúsculas, como se guarda). */
    abstract existsActivoByEmail(email: string): Promise<boolean>
    abstract create(datos: NuevoUsuario): Promise<void>
    abstract update(id: number, cambios: CambiosUsuario): Promise<boolean>
    abstract delete(id: number): Promise<boolean>
}
