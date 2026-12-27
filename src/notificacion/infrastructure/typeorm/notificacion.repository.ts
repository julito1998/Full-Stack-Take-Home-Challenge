import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { NotificacionEntity } from './notificacion.entity.js'
import { Notificacion } from '../../domain/models/notificacion.model.js'
import { toNotificacion } from './notificacion-entity.mapper.js'
import {
    CambiosNotificacion,
    NotificacionRepository,
    NuevaNotificacion,
} from '../../domain/puertos/notificacion.repository.abstract.js'
import { UsuarioNoEncontradoError } from '../../../usuario/domain/errors/usuario-no-encontrado.error.js'
import {
    CodigoPostgres,
    traducirErrorPostgres,
} from '../../../common/infrastructure/database/postgres-errors.js'

@Injectable()
export class NotificacionTypeOrmRepository implements NotificacionRepository {
    constructor(
        @InjectRepository(NotificacionEntity)
        private readonly repository: Repository<NotificacionEntity>
    ) {}

    async findAll(page: number, limit: number): Promise<Notificacion[]> {
        const entities = await this.repository.find({
            relations: {
                creadoPor: true,
                envios: true,
            },
            order: { id: 'ASC', envios: { id: 'ASC' } },
            skip: (page - 1) * limit,
            take: limit,
            where: {
                creadoPor: {
                    isActive: true,
                },
            },
        })
        return entities.map(toNotificacion)
    }

    async findById(id: number): Promise<Notificacion | null> {
        const entity = await this.repository.findOne({
            relations: {
                creadoPor: true,
                envios: true,
            },
            order: { envios: { id: 'ASC' } },
            where: {
                id,
                creadoPor: {
                    isActive: true,
                },
            },
        })
        return entity ? toNotificacion(entity) : null
    }

    exists(id: number): Promise<boolean> {
        return this.repository.existsBy({ id })
    }

    async create(datos: NuevaNotificacion): Promise<void> {
        const { titulo, contenido, creadoPorIdUsuario } = datos
        try {
            await this.repository.save({
                titulo,
                contenido,
                creadoPor: { id: creadoPorIdUsuario },
            })
        } catch (error) {
            throw traducirErrorPostgres(error, {
                [CodigoPostgres.ForeignKeyViolation]:
                    new UsuarioNoEncontradoError('creadoPorIdUsuario'),
            })
        }
    }

    async update(id: number, cambios: CambiosNotificacion): Promise<boolean> {
        if (Object.keys(cambios).length === 0) {
            return this.repository.existsBy({ id })
        }
        const { affected } = await this.repository.update(id, cambios)
        return (affected ?? 0) > 0
    }

    async delete(id: number): Promise<boolean> {
        const { affected } = await this.repository.delete(id)
        return (affected ?? 0) > 0
    }
}
