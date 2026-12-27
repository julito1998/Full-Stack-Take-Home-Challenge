import { Injectable } from '@nestjs/common'
import { Usuario } from '../domain/models/usuario.model.js'
import {
    CambiosUsuario,
    NuevoUsuario,
    UsuarioRepository,
} from '../domain/puertos/usuario.repository.abstract.js'
import { UsuarioNoEncontradoError } from '../domain/errors/usuario-no-encontrado.error.js'

/** Datos para crear un usuario. Si no viene isActive, se crea activo. */
export type DatosCrearUsuario = Omit<NuevoUsuario, 'isActive'> &
    Partial<Pick<NuevoUsuario, 'isActive'>>

/** PUT: reemplazo completo de los campos editables. */
export type DatosReemplazarUsuario = Required<CambiosUsuario>

/**
 * Casos de uso de usuarios. Solo depende del dominio (modelo, errores y el
 * puerto UsuarioRepository): no conoce HTTP ni TypeORM.
 */
@Injectable()
export class UsuarioService {
    constructor(private readonly usuarioRepository: UsuarioRepository) {}

    findAll(page: number, limit: number): Promise<Usuario[]> {
        return this.usuarioRepository.findAll(page, limit)
    }

    async findOne(id: number): Promise<Usuario> {
        const usuario = await this.usuarioRepository.findById(id)
        if (!usuario) {
            throw new UsuarioNoEncontradoError()
        }
        return usuario
    }

    async remove(id: number): Promise<void> {
        const existia = await this.usuarioRepository.delete(id)
        if (!existia) {
            throw new UsuarioNoEncontradoError()
        }
    }

    create(datos: DatosCrearUsuario): Promise<void> {
        const { email, nombre, password, isActive } = datos
        const nuevoUsuario: NuevoUsuario = {
            email,
            nombre,
            password,
            isActive: isActive ?? true,
        }
        return this.usuarioRepository.create(nuevoUsuario)
    }

    /** PUT: reemplaza los campos editables (el email no es editable). */
    async replace(id: number, datos: DatosReemplazarUsuario): Promise<void> {
        const { nombre, password, isActive } = datos
        const existia = await this.usuarioRepository.update(id, {
            nombre,
            password,
            isActive,
        })
        if (!existia) {
            throw new UsuarioNoEncontradoError()
        }
    }

    /** PATCH: modifica solo los campos editables que vienen en el body. */
    async update(id: number, datos: CambiosUsuario): Promise<void> {
        const { nombre, password, isActive } = datos
        const cambios: CambiosUsuario = {}
        if (nombre !== undefined) cambios.nombre = nombre
        if (password !== undefined) cambios.password = password
        if (isActive !== undefined) cambios.isActive = isActive

        // Con cambios vacíos el repositorio solo comprueba que exista, así
        // un PATCH con body vacío a un id inexistente también responde 404.
        const existia = await this.usuarioRepository.update(id, cambios)
        if (!existia) {
            throw new UsuarioNoEncontradoError()
        }
    }
}
