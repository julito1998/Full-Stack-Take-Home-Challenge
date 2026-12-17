import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { NotificacionEntity } from './notificacion.entity.js'
import { Notificacion } from '../../domain/notificacion.model.js'
import { toNotificacion } from './notificacion-entity.mapper.js'
import {
    CambiosNotificacion,
    NotificacionRepository,
    NuevaNotificacion,
} from '../../domain/notificacion.repository.abstract.js'
import { UsuarioNoEncontradoError } from '../../../usuario/domain/errors/usuario-no-encontrado.error.js'
import { esViolacionDeClaveForanea } from '../../../database/postgres-errors.js'

@Injectable()
export class NotificacionTypeOrmRepository implements NotificacionRepository {
    constructor(
        @InjectRepository(NotificacionEntity)
        private readonly repository: Repository<NotificacionEntity>
    ) {}

    async findAll(page: number, limit: number): Promise<Notificacion[]> {
        const entities = await this.repository.find({
            relations: { 
                usuario : true
            },
            order: { id: 'ASC' },
            skip: (page - 1) * limit,
            take: limit,
            where : {
                usuario : {
                    isActive : true
                }
            }
        })
        return entities.map(toNotificacion)
    }

    async findById(id: number): Promise<Notificacion | null> {
        const entity = await this.repository.findOne(
            { 
                relations: { 
                    usuario : true
                },
                where: { 
                    id, 
                    usuario : {
                        isActive : true
                    } 
                } 
            })
        return entity ? toNotificacion(entity) : null
    }

    async create(datos: NuevaNotificacion): Promise<void> {
        const { titulo, contenido, canal, usuarioId } = datos
        try {
            await this.repository.save({
                titulo,
                contenido,
                canal,
                usuario: { id: usuarioId },
            })
        } catch (error) {
            // La única clave foránea de "notificaciones" es la del usuario.
            // Confiar en ella y no en un SELECT previo evita la condición de
            // carrera con un usuario que se borra mientras se crea la
            // notificación.
            if (esViolacionDeClaveForanea(error)) {
                throw new UsuarioNoEncontradoError()
            }
            throw error
        }
    }

    async update(id: number, cambios: CambiosNotificacion): Promise<boolean> {
        // update() del Repository de TypeORM sin valores lanza error, así que
        // con cambios vacíos (PATCH con body vacío, que es válido) solo se
        // comprueba que la notificación exista.
        if (Object.keys(cambios).length === 0) {
            return this.repository.existsBy({ id })
        }
        const { affected } = await this.repository.update(id, cambios)
        return (affected ?? 0) > 0
    }

    async delete(id: number): Promise<boolean> {
        const { affected } = await this.repository.delete(id)
        return (affected ?? 0) > 0
    }
}
