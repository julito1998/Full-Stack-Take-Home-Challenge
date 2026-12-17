import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { UsuarioEntity } from './usuario.entity.js'
import { Usuario } from '../../domain/usuario.model.js'
import { toUsuario } from './usuario-entity.mapper.js'
import { EmailYaRegistradoError } from '../../domain/errors/email-ya-registrado.error.js'
import { esViolacionDeUnicidad } from '../../../database/postgres-errors.js'
import {
    CambiosUsuario,
    NuevoUsuario,
    UsuarioRepository,
} from '../../domain/usuario.repository.abstract.js'

@Injectable()
export class UsuarioTypeOrmRepository implements UsuarioRepository {
    constructor(
        @InjectRepository(UsuarioEntity)
        private readonly repository: Repository<UsuarioEntity>
    ) {}

    async findAll(page: number, limit: number): Promise<Usuario[]> {
        const entities = await this.repository.find({
            relations : {
                notificaciones : true
            },
            select : {
                notificaciones : true
            },
            order: { id: 'ASC' },
            skip: (page - 1) * limit,
            take: limit,
        })
        return entities.map(toUsuario)
    }

    async findById(id: number): Promise<Usuario | null> {
        const entity = await this.repository.findOne({
            where: { id },
            relations: { 
                notificaciones: true 
            },
            select : {
                notificaciones : true
            },
        })
        return entity ? toUsuario(entity) : null
    }

    exists(id: number): Promise<boolean> {
        return this.repository.existsBy({ id })
    }

    async create(datos: NuevoUsuario): Promise<void> {
        try {
            await this.repository.insert(datos)
        } catch (error) {
            // La única restricción UNIQUE de "usuarios" (además de la PK, que
            // genera la base) es la del email. Confiar en la restricción y no
            // en un SELECT previo evita la condición de carrera entre dos
            // altas simultáneas con el mismo email.
            if (esViolacionDeUnicidad(error)) {
                throw new EmailYaRegistradoError()
            }
            throw error
        }
    }

    async update(id: number, cambios: CambiosUsuario): Promise<boolean> {
        // update() del Repository de TypeORM sin valores lanza error, así que
        // con cambios vacíos (PATCH con body vacío, que es válido) solo se
        // comprueba que el usuario exista.
        if (Object.keys(cambios).length === 0) {
            return this.exists(id)
        }
        const { affected } = await this.repository.update(id, cambios)
        return (affected ?? 0) > 0
    }

    async delete(id: number): Promise<boolean> {
        const { affected } = await this.repository.delete(id)
        return (affected ?? 0) > 0
    }
}
