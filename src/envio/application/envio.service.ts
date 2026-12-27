import { Injectable } from '@nestjs/common'
import { Envio } from '../domain/models/envio.model.js'
import {
    CambiosEnvio,
    EnvioRepository,
    NuevoEnvio,
} from '../domain/puertos/envio.repository.abstract.js'
import { EnvioNoEncontradoError } from '../domain/errors/envio-no-encontrado.error.js'

/** PUT: reemplazo completo. `numero` y `fecha` son opcionales: si no vienen quedan en null. */
export type DatosReemplazarEnvio = Required<
    Pick<CambiosEnvio, 'remitente' | 'mensaje' | 'destinatario'>
> &
    Pick<CambiosEnvio, 'numero' | 'fecha'>

/**
 * Casos de uso de envíos. Solo depende del dominio (modelo, errores y el
 * puerto EnvioRepository): no conoce HTTP ni TypeORM.
 * El estado no se puede modificar desde acá: lo cambia la lógica de envío.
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

    async remove(id: number): Promise<void> {
        const existia = await this.envioRepository.delete(id)
        if (!existia) {
            throw new EnvioNoEncontradoError()
        }
    }

    create(datos: NuevoEnvio): Promise<void> {
        const { remitente, mensaje, destinatario, numero, fecha } = datos
        return this.envioRepository.create({
            remitente,
            mensaje,
            destinatario,
            numero,
            fecha,
        })
    }

    async replace(id: number, datos: DatosReemplazarEnvio): Promise<void> {
        const { remitente, mensaje, destinatario, numero, fecha } = datos
        const existia = await this.envioRepository.update(id, {
            remitente,
            mensaje,
            destinatario,
            numero: numero ?? null,
            fecha: fecha ?? null,
        })
        if (!existia) {
            throw new EnvioNoEncontradoError()
        }
    }

    async update(id: number, datos: CambiosEnvio): Promise<void> {
        const { remitente, mensaje, destinatario, numero, fecha } = datos
        const cambios: CambiosEnvio = {}
        if (remitente !== undefined) cambios.remitente = remitente
        if (mensaje !== undefined) cambios.mensaje = mensaje
        if (destinatario !== undefined) cambios.destinatario = destinatario
        if (numero !== undefined) cambios.numero = numero
        if (fecha !== undefined) cambios.fecha = fecha

        // Con cambios vacíos el repositorio solo comprueba que exista.
        const existia = await this.envioRepository.update(id, cambios)
        if (!existia) {
            throw new EnvioNoEncontradoError()
        }
    }
}
