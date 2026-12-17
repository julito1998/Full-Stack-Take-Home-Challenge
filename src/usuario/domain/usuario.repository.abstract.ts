import { Usuario } from './usuario.model.js'

/** Datos para crear un usuario. */
export type NuevoUsuario = Pick<Usuario, 'email' | 'password' | 'isActive'>

/**
 * Campos que se pueden modificar después de crear el usuario. Solo el
 * password es editable en este caso. Sin readonly para que el service pueda
 * armarlo campo por campo.
 */
export type CambiosUsuario = { -readonly [K in 'password' | 'isActive']?: Usuario[K] }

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

    /** Devuelve el usuario con sus notificaciones, o null si no existe. */
    abstract findById(id: number): Promise<Usuario | null>

    abstract exists(id: number): Promise<boolean>

    /** Lanza EmailYaRegistradoError si ya existe un usuario con ese email. */
    abstract create(datos: NuevoUsuario): Promise<void>

    /** Aplica los cambios. Devuelve false si el usuario no existe. */
    abstract update(id: number, cambios: CambiosUsuario): Promise<boolean>

    /** Devuelve false si el usuario no existe. */
    abstract delete(id: number): Promise<boolean>
}
