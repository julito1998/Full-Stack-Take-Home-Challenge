import { UsuarioEntity } from './usuario.entity.js'
import { Usuario } from '../../domain/models/usuario.model.js' 
import { toNotificacion } from '../../../notificacion/infrastructure/typeorm/notificacion-entity.mapper.js'

export function toUsuario(entity: UsuarioEntity): Usuario {
    return new Usuario({
        id: entity.id,
        email: entity.email,
        nombre: entity.nombre,
        password: entity.password,
        isActive: entity.isActive,
        notificaciones: entity.notificaciones?.map(toNotificacion),
    })
}
