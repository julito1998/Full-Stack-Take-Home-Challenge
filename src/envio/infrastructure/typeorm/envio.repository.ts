import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { EnvioEntity } from './envio.entity.js'
import { Envio } from '../../domain/models/envio.model.js'
import { toEnvio } from './envio-entity.mapper.js'
import { NotificacionCanalEnvioEntity } from '../../../notificacion/infrastructure/typeorm/notificacion-canal-envio.entity.js'
import { NotificacionNoEncontradaError } from '../../../notificacion/domain/errors/notificacion-no-encontrada.error.js'
import { EstadoEnvio } from '../../domain/enums/estado-envio.enum.js'
import {
    CambiosEnvio,
    EnvioARegistrar,
    EnvioRepository,
    NuevoEnvio,
} from '../../domain/puertos/envio.repository.abstract.js'
import { EnvioAsociadoError } from '../../domain/errors/envio-asociado.error.js'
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

    exists(id: number): Promise<boolean> {
        return this.repository.existsBy({ id })
    }

    async create(datos: NuevoEnvio): Promise<void> {
        await this.repository.insert(datos)
    }

    async update(id: number, cambios: CambiosEnvio): Promise<boolean> {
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
                [CodigoPostgres.RestrictViolation]: new EnvioAsociadoError(),
            })
        }
    }

    async registrar(datos: EnvioARegistrar): Promise<number> {
        const { idNotificacion, canal, ...envio } = datos
        try {
            return await this.repository.manager.transaction(
                async (manager) => {
                    const { identifiers } = await manager.insert(
                        EnvioEntity,
                        envio
                    )
                    const idEnvio = identifiers[0].id as number
                    await manager.insert(NotificacionCanalEnvioEntity, {
                        canal,
                        notificacion: { id: idNotificacion },
                        envio: { id: idEnvio },
                    })
                    return idEnvio
                }
            )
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
