import {
    Entity,
    Column,
    PrimaryGeneratedColumn,
    OneToMany,
    Unique,
} from 'typeorm'
import { NotificacionEntity } from '../../../notificacion/infrastructure/typeorm/notificacion.entity.js'

@Entity('usuarios')
@Unique('uq_usuarios_email', ['email'])
export class UsuarioEntity {
    @PrimaryGeneratedColumn({ primaryKeyConstraintName: 'pk_usuarios' })
    id: number

    @Column({ type: 'varchar', length: 255 })
    email: string

    @Column({ type: 'varchar', length: 50 })
    password: string

    @Column({ type: 'varchar', length: 100, default: '' })
    nombre: string

    @Column({ name: 'is_active', default: true })
    isActive: boolean

    @OneToMany(
        () => NotificacionEntity,
        (notificacion) => notificacion.creadoPor
    )
    notificaciones: NotificacionEntity[]
}
