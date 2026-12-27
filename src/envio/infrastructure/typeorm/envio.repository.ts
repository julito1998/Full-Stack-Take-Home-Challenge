import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { EnvioEntity } from './envio.entity.js'
import { Envio } from '../../domain/models/envio.model.js'
import { toEnvio } from './envio-entity.mapper.js'
import { NotificacionNoEncontradaError } from '../../../notificacion/domain/errors/notificacion-no-encontrada.error.js'
import { EstadoEnvio } from '../../domain/enums/estado-envio.enum.js'
import {
    EnvioARegistrar,
    EnvioRepository,
} from '../../domain/puertos/envio.repository.abstract.js'
import {
    CodigoPostgres,
    traducirErrorPostgres,
} from '../../../common/infrastructure/database/postgres-errors.js'

@Injectable()
export class EnvioTypeOrmRepository implements EnvioRepository {
    constructor(
        @InjectRepository(EnvioEntity)
        private readonly repository: Repository<EnvioEntity>
    ) {}

    async findAll(page: number, limit: number): Promise<Envio[]> {
        const entities = await this.repository.find({
            order: { id: 'ASC' },
            skip: (page - 1) * limit,
            take: limit,
        })
        return entities.map(toEnvio)
    }

    async findById(id: number): Promise<Envio | null> {
        const entity = await this.repository.findOneBy({ id })
        return entity ? toEnvio(entity) : null
    }

    async findByNotificacion(idNotificacion: number): Promise<Envio[]> {
        const entities = await this.repository.find({
            where: { idNotificacion },
            order: { id: 'ASC' },
        })
        return entities.map(toEnvio)
    }

    async registrar(datos: EnvioARegistrar): Promise<number> {
        try {
            const { identifiers } = await this.repository.insert(datos)
            return identifiers[0].id as number
        } catch (error) {
            throw traducirErrorPostgres(error, {
                [CodigoPostgres.ForeignKeyViolation]:
                    new NotificacionNoEncontradaError(),
            })
        }
    }

    async cambiarEstado(id: number, estado: EstadoEnvio): Promise<void> {
        await this.repository.update(id, { estado })
    }
}
