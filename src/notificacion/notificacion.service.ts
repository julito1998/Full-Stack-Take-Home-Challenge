import { Injectable } from '@nestjs/common'
import { Notificacion } from './domain/notificacion.model.js'
import {
    CambiosNotificacion,
    NotificacionRepository,
} from './domain/notificacion.repository.abstract.js'
import { NotificacionNoEncontradaError } from './domain/errors/notificacion-no-encontrada.error.js'
import { CrearNotificacionDto } from './dto/crear-notificacion.dto.js'
import {
    ActualizarNotificacionDto,
    ActualizarParcialNotificacionDto,
} from './dto/actualizar-notificacion.dto.js'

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

    create(crearNotificacionDto: CrearNotificacionDto): Promise<void> {
        const { titulo, contenido, canal, usuarioId } = crearNotificacionDto
        return this.notificacionRepository.create({
            titulo,
            contenido,
            canal,
            usuarioId,
        })
    }

    async replace(
        id: number,
        actualizarNotificacionDto: ActualizarNotificacionDto
    ): Promise<void> {
        const { titulo, contenido, canal } = actualizarNotificacionDto
        const existia = await this.notificacionRepository.update(id, {
            titulo,
            contenido,
            canal,
        })
        if (!existia) {
            throw new NotificacionNoEncontradaError()
        }
    }

    async update(
        id: number,
        actualizarParcialNotificacionDto: ActualizarParcialNotificacionDto
    ): Promise<void> {
        const { titulo, contenido, canal } = actualizarParcialNotificacionDto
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