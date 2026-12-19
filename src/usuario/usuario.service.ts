import { Injectable } from '@nestjs/common'
import { Usuario } from './domain/usuario.model.js'
import { CambiosUsuario, NuevoUsuario, UsuarioRepository } from './domain/usuario.repository.abstract.js'
import { UsuarioNoEncontradoError } from './domain/errors/usuario-no-encontrado.error.js'
import { CrearUsuarioDto } from './dto/crear-usuario.dto.js'
import {
    ActualizarParcialUsuarioDto,
    ActualizarUsuarioDto,
} from './dto/actualizar-usuario.dto.js'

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

    create(crearUsuarioDto: CrearUsuarioDto): Promise<void> {
        const { email, password, isActive } = crearUsuarioDto;
        const nuevoUsuario: NuevoUsuario = {
            email, 
            password, 
            isActive : isActive === undefined ? true : isActive
        }
        return this.usuarioRepository.create(nuevoUsuario)
    }

    /** PUT: reemplaza los campos editables (el email no es editable). */
    async replace(
        id: number,
        actualizarUsuarioDto: ActualizarUsuarioDto
    ): Promise<void> {
        const { password, isActive } = actualizarUsuarioDto;
        const existia = await this.usuarioRepository.update(id, { password, isActive })
        if (!existia) {
            throw new UsuarioNoEncontradoError()
        }
    }

    /** PATCH: modifica solo los campos editables que vienen en el body. */
    async update(
        id: number,
        actualizarParcialUsuarioDto: ActualizarParcialUsuarioDto
    ): Promise<void> {
        const { password, isActive } = actualizarParcialUsuarioDto
        const cambios: CambiosUsuario = {}
        if (password !== undefined) cambios.password = password
        if (isActive !== undefined) cambios.isActive = isActive;

        // Con cambios vacíos el repositorio solo comprueba que exista, así
        // un PATCH con body vacío a un id inexistente también responde 404.
        const existia = await this.usuarioRepository.update(id, cambios)
        if (!existia) {
            throw new UsuarioNoEncontradoError()
        }
    }
}
