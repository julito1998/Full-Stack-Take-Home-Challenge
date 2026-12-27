import { Injectable } from '@nestjs/common'
import { Envio } from '../domain/models/envio.model.js'
import { EnvioRepository } from '../domain/puertos/envio.repository.abstract.js'
import { EnvioNoEncontradoError } from '../domain/errors/envio-no-encontrado.error.js'

/**
 * Consultas de envíos. Solo depende del dominio (modelo, errores y el puerto
 * EnvioRepository): no conoce HTTP ni TypeORM.
 * Los envíos se crean desde su notificación y no se editan.
 */
@Injectable()
export class EnvioService {
    constructor(private readonly envioRepository: EnvioRepository) {}

    findAll(page: number, limit: number): Promise<Envio[]> {
        return this.envioRepository.findAll(page, limit)
    }

    async findOne(id: number): Promise<Envio> {
        const envio = await this.envioRepository.findById(id)
        if (!envio) {
            throw new EnvioNoEncontradoError()
        }
        return envio
    }
}
