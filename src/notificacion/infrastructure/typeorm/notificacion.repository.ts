import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { NotificacionEntity } from './notificacion.entity.js'
import { NotificacionCanalEnvioEntity } from './notificacion-canal-envio.entity.js'
import {
    Notificacion,
    NotificacionEnvio,
} from '../../domain/notificacion.model.js'
import {
    toNotificacion,
    toNotificacionEnvio,
} from './notificacion-entity.mapper.js'
import {
    CambiosNotificacion,
    NotificacionRepository,
    NuevaAsociacionEnvio,
    NuevaNotificacion,
} from '../../domain/notificacion.repository.abstract.js'
import { UsuarioNoEncontradoError } from '../../../usuario/domain/errors/usuario-no-encontrado.error.js'
import { EnvioNoEncontradoError } from '../../../envio/domain/errors/envio-no-encontrado.error.js'
import { NotificacionConEnviosError } from '../../domain/errors/notificacion-con-envios.error.js'
import { AsociacionEnvioDuplicadaError } from '../../domain/errors/asociacion-envio-duplicada.error.js'
import {
    CodigoPostgres,
    traducirErrorPostgres,
} from '../../../database/postgres-errors.js'

@Injectable()
export class NotificacionTypeOrmRepository implements NotificacionRepository {
    constructor(
        @InjectRepository(NotificacionEntity)
        private readonly repository: Repository<NotificacionEntity>,
        @InjectRepository(NotificacionCanalEnvioEntity)
        private readonly canalEnvioRepository: Repository<NotificacionCanalEnvioEntity>
    ) {}

    async findAll(page: number, limit: number): Promise<Notificacion[]> {
        const entities = await this.repository.find({
            relations: {
                creadoPor: true,
                canalesEnvio: { envio: true },
            },
            order: { id: 'ASC', canalesEnvio: { id: 'ASC' } },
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
                canalesEnvio: { envio: true },
            },
            order: { canalesEnvio: { id: 'ASC' } },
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
        try {
            const { affected } = await this.repository.delete(id)
            return (affected ?? 0) > 0
        } catch (error) {
            throw traducirErrorPostgres(error, {
                [CodigoPostgres.RestrictViolation]:
                    new NotificacionConEnviosError(),
            })
        }
    }

    async findEnvios(id: number): Promise<NotificacionEnvio[]> {
        const entities = await this.canalEnvioRepository.find({
            where: { notificacion: { id } },
            relations: { envio: true },
            order: { id: 'ASC' },
        })
        return entities.map(toNotificacionEnvio)
    }

    async asociarEnvio(id: number, datos: NuevaAsociacionEnvio): Promise<void> {
        const { idEnvio, canal } = datos
        try {
            await this.canalEnvioRepository.insert({
                canal,
                notificacion: { id },
                envio: { id: idEnvio },
            })
        } catch (error) {
            throw traducirErrorPostgres(error, {
                [CodigoPostgres.ForeignKeyViolation]:
                    new EnvioNoEncontradoError('idEnvio'),
                [CodigoPostgres.UniqueViolation]:
                    new AsociacionEnvioDuplicadaError(),
            })
        }
    }

    async desasociarEnvio(id: number, idAsociacion: number): Promise<boolean> {
        const { affected } = await this.canalEnvioRepository
            .createQueryBuilder()
            .delete()
            .where('id = :idAsociacion AND id_notificacion = :id', {
                idAsociacion,
                id,
            })
            .execute()
        return (affected ?? 0) > 0
    }
}
