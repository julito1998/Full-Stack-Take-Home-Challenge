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

    /** Si el usuario no existe, el repositorio lanza UsuarioNoEncontradoError. */
    create(crearNotificacionDto: CrearNotificacionDto): Promise<void> {
        const { titulo, contenido, canal, usuarioId } = crearNotificacionDto
        return this.notificacionRepository.create({
            titulo,
            contenido,
            canal,
            usuarioId,
        })
    }

    /** PUT: reemplaza los campos editables (el usuario no es editable). */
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

    /** PATCH: modifica solo los campos editables que vienen en el body. */
    async update(
        id: number,
        actualizarParcialNotificacionDto: ActualizarParcialNotificacionDto
    ): Promise<void> {
        const { titulo, contenido, canal } = actualizarParcialNotificacionDto
        const cambios: CambiosNotificacion = {}
        if (titulo !== undefined) cambios.titulo = titulo
        if (contenido !== undefined) cambios.contenido = contenido
        if (canal !== undefined) cambios.canal = canal

        // Con cambios vacíos el repositorio solo comprueba que exista, así
        // un PATCH con body vacío a un id inexistente también responde 404.
        const existia = await this.notificacionRepository.update(id, cambios)
        if (!existia) {
            throw new NotificacionNoEncontradaError()
        }
    }
}
