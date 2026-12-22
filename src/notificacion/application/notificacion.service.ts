import { Injectable } from '@nestjs/common'
import {
    Notificacion,
    NotificacionEnvio,
} from '../domain/notificacion.model.js'
import {
    CambiosNotificacion,
    NotificacionRepository,
    NuevaAsociacionEnvio,
    NuevaNotificacion,
} from '../domain/notificacion.repository.abstract.js'
import { NotificacionNoEncontradaError } from '../domain/errors/notificacion-no-encontrada.error.js'
import { AsociacionEnvioNoEncontradaError } from '../domain/errors/asociacion-envio-no-encontrada.error.js'

/** PUT: reemplazo completo de los campos editables. */
export type DatosReemplazarNotificacion = Required<CambiosNotificacion>

/**
 * Casos de uso de notificaciones. Solo depende del dominio (modelo, errores
 * y el puerto NotificacionRepository): no conoce HTTP ni TypeORM.
 */
@Injectable()
export class NotificacionService {
    constructor(
        private readonly notificacionRepository: NotificacionRepository
    ) {}

    findAll(page: number, limit: number): Promise<Notificacion[]> {
        return this.notificacionRepository.findAll(page, limit)
    }

    async findOne(id: number): Promise<Notificacion> {
        const notificacion = await this.notificacionRepository.findById(id)
        if (!notificacion) {
            throw new NotificacionNoEncontradaError()
        }
        return notificacion
    }

    async remove(id: number): Promise<void> {
        const existia = await this.notificacionRepository.delete(id)
        if (!existia) {
            throw new NotificacionNoEncontradaError()
        }
    }

    create(datos: NuevaNotificacion): Promise<void> {
        const { titulo, contenido, creadoPorIdUsuario } = datos
        return this.notificacionRepository.create({
            titulo,
            contenido,
            creadoPorIdUsuario,
        })
    }

    async replace(
        id: number,
        datos: DatosReemplazarNotificacion
    ): Promise<void> {
        const { titulo, contenido } = datos
        const existia = await this.notificacionRepository.update(id, {
            titulo,
            contenido,
        })
        if (!existia) {
            throw new NotificacionNoEncontradaError()
        }
    }

    async update(id: number, datos: CambiosNotificacion): Promise<void> {
        const { titulo, contenido } = datos
        const cambios: CambiosNotificacion = {}
        if (titulo !== undefined) cambios.titulo = titulo
        if (contenido !== undefined) cambios.contenido = contenido

        const existia = await this.notificacionRepository.update(id, cambios)
        if (!existia) {
            throw new NotificacionNoEncontradaError()
        }
    }

    async findEnvios(id: number): Promise<NotificacionEnvio[]> {
        await this.asegurarQueExiste(id)
        return this.notificacionRepository.findEnvios(id)
    }

    async asociarEnvio(id: number, datos: NuevaAsociacionEnvio): Promise<void> {
        await this.asegurarQueExiste(id)
        const { idEnvio, canal } = datos
        return this.notificacionRepository.asociarEnvio(id, { idEnvio, canal })
    }

    async desasociarEnvio(id: number, idAsociacion: number): Promise<void> {
        const existia = await this.notificacionRepository.desasociarEnvio(
            id,
            idAsociacion
        )
        if (!existia) {
            throw new AsociacionEnvioNoEncontradaError()
        }
    }

    private async asegurarQueExiste(id: number): Promise<void> {
        if (!(await this.notificacionRepository.exists(id))) {
            throw new NotificacionNoEncontradaError()
        }
    }
}
