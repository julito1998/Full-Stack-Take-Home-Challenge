import { UsuarioEntity } from './usuario.entity.js'
import { Usuario } from '../../domain/usuario.model.js'
import { toNotificacion } from '../../../notificacion/infrastructure/typeorm/notificacion-entity.mapper.js'

/**
 * Convierte la entidad de TypeORM en el modelo de dominio. `notificaciones`
 * solo se copia si la relación fue cargada.
 */
export function toUsuario(entity: UsuarioEntity): Usuario {
    return new Usuario({
        id: entity.id,
        email: entity.email,
        password: entity.password,
        isActive: entity.isActive,
        notificaciones: entity.notificaciones?.map(toNotificacion),
    })
}
