import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm'
import { NotificacionEntity } from '../../../notificacion/infrastructure/typeorm/notificacion.entity.js'

@Entity('usuarios')
export class UsuarioEntity {
    @PrimaryGeneratedColumn()
    id: number

    @Column({ type: 'varchar', length: 150, unique: true })
    email: string

    @Column({ type: 'varchar', length: 30 })
    password: string

    @Column({ default: true })
    isActive: boolean

    @OneToMany(() => NotificacionEntity, (notificacion) => notificacion.usuario)
    notificaciones: NotificacionEntity[]
}
