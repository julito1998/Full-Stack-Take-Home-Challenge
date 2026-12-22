import { Injectable } from '@nestjs/common'
import { Notificacion } from '../domain/notificacion.model.js'
import {
    CambiosNotificacion,
    NotificacionRepository,
    NuevaNotificacion,
} from '../domain/notificacion.repository.abstract.js'
import { NotificacionNoEncontradaError } from '../domain/errors/notificacion-no-encontrada.error.js'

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
        const { titulo, contenido, canal, usuarioId } = datos
        return this.notificacionRepository.create({
            titulo,
            contenido,
            canal,
            usuarioId,
        })
    }

    async replace(
        id: number,
        datos: DatosReemplazarNotificacion
    ): Promise<void> {
        const { titulo, contenido, canal } = datos
        const existia = await this.notificacionRepository.update(id, {
            titulo,
            contenido,
            canal,
        })
        if (!existia) {
            throw new NotificacionNoEncontradaError()
        }
    }

    async update(id: number, datos: CambiosNotificacion): Promise<void> {
        const { titulo, contenido, canal } = datos
        const cambios: CambiosNotificacion = {}
        if (titulo !== undefined) cambios.titulo = titulo
        if (contenido !== undefined) cambios.contenido = contenido
        if (canal !== undefined) cambios.canal = canal

        const existia = await this.notificacionRepository.update(id, cambios)
        if (!existia) {
            throw new NotificacionNoEncontradaError()
        }
    }
}
