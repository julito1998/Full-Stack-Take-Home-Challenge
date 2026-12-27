import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { UsuarioEntity } from './usuario.entity.js'
import { Usuario } from '../../domain/models/usuario.model.js'
import { toUsuario } from './usuario-entity.mapper.js'
import { EmailYaRegistradoError } from '../../domain/errors/email-ya-registrado.error.js'
import { UsuarioConNotificacionesError } from '../../domain/errors/usuario-con-notificaciones.error.js'
import {
    CodigoPostgres,
    traducirErrorPostgres,
} from '../../../common/infrastructure/database/postgres-errors.js'
import {
    CambiosUsuario,
    NuevoUsuario,
    UsuarioRepository,
} from '../../domain/puertos/usuario.repository.abstract.js'

@Injectable()
export class UsuarioTypeOrmRepository implements UsuarioRepository {
    constructor(
        @InjectRepository(UsuarioEntity)
        private readonly repository: Repository<UsuarioEntity>
    ) {}

    async findAll(page: number, limit: number): Promise<Usuario[]> {
        const entities = await this.repository.find({
            relations: {
                notificaciones: true,
            },
            select: {
                notificaciones: true,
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
                notificaciones: true,
            },
            select: {
                notificaciones: true,
            },
        })
        return entity ? toUsuario(entity) : null
    }

    exists(id: number): Promise<boolean> {
        return this.repository.existsBy({ id })
    }

    existsActivoByEmail(email: string): Promise<boolean> {
        return this.repository.existsBy({
            email: email.trim().toLowerCase(),
            isActive: true,
        })
    }

    async create(datos: NuevoUsuario): Promise<void> {
        try {
            await this.repository.insert(datos)
        } catch (error) {
            throw traducirErrorPostgres(error, {
                [CodigoPostgres.UniqueViolation]: new EmailYaRegistradoError(),
            })
        }
    }

    async update(id: number, cambios: CambiosUsuario): Promise<boolean> {
        if (Object.keys(cambios).length === 0) {
            return this.exists(id)
        }
        const { affected } = await this.repository.update(id, cambios)
        return (affected ?? 0) > 0
    }

    async delete(id: number): Promise<boolean> {
        try {
            const { affected } = await this.repository.delete(id)
            return (affected ?? 0) > 0
        } catch (error) {
            throw traducirErrorPostgres(error, {
                [CodigoPostgres.RestrictViolation]:
                    new UsuarioConNotificacionesError(),
            })
        }
    }
}
