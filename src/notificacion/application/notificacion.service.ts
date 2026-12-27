import { Injectable } from '@nestjs/common'
import { CanalEnvio } from '../../envio/domain/enums/canal-envio.enum.js'
import { EstrategiaEnvioFactory } from '../../envio/application/estrategia-envio.factory.js'
import {
    Notificacion,
    NotificacionEnvio,
} from '../domain/models/notificacion.model.js'
import {
    CambiosNotificacion,
    NotificacionRepository,
    NuevaNotificacion,
} from '../domain/puertos/notificacion.repository.abstract.js'
import { NotificacionNoEncontradaError } from '../domain/errors/notificacion-no-encontrada.error.js'
import { AsociacionEnvioNoEncontradaError } from '../domain/errors/asociacion-envio-no-encontrada.error.js'


/** Datos que informa quien pide el envío: el resto se deriva de la notificación. */
export interface NuevoEnvioNotificacion {
    canal: CanalEnvio
    destinatario: string
    numero?: string
    fecha?: Date
}

/** PUT: reemplazo completo de los campos editables. */
export type DatosReemplazarNotificacion = Required<CambiosNotificacion>

/**
 * Casos de uso de notificaciones. Solo depende del dominio (modelo, errores
 * y el puerto NotificacionRepository): no conoce HTTP ni TypeORM.
 */
@Injectable()
export class NotificacionService {
    constructor(
        private readonly notificacionRepository: NotificacionRepository,
        private readonly estrategiaEnvioFactory: EstrategiaEnvioFactory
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

    /**
     * Crea el envío de la notificación y lo ejecuta con la estrategia del canal.
     * El mensaje es título + contenido y el remitente es quien creó la notificación.
     */
    async crearEnvio(id: number, datos: NuevoEnvioNotificacion): Promise<void> {
        const notificacion = await this.findOne(id)
        if (!notificacion.creadoPor) {
            throw new Error(`La notificación ${id} no tiene creador cargado`)
        }
        const { canal, destinatario, numero, fecha } = datos

        const estrategia = this.estrategiaEnvioFactory.crear(canal, {
            idNotificacion: notificacion.id,
            remitente: notificacion.creadoPor.email,
            destinatario,
            mensaje: `${notificacion.titulo}\n\n${notificacion.contenido}`,
            asunto: notificacion.titulo,
            contenido: notificacion.contenido,
            numero,
            fecha,
        })
        notificacion.setStrategyEnvio(estrategia)
        await notificacion.ejecutarStrategyEnvio()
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
