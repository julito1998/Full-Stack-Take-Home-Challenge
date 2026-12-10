import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm'
import { UsuarioEntity } from '../usuario/usuario.entity.js'

export enum CanalNotificacion {
    EMAIL = 'email',
    SMS = 'sms',
    PUSH = 'push'
}

@Entity('notificaciones')
export class NotificacionEntity {
    @PrimaryGeneratedColumn()
    id: number

    @Column({ type: 'varchar', length: 100 })
    titulo: string;

    @Column({ type: 'varchar', length: 255 })
    contenido: string;

    @Column({ type: 'enum', enum: [CanalNotificacion], length: 20 })
    canal: CanalNotificacion;

    @ManyToOne(() => UsuarioEntity, (usuario) => usuario.notificaciones)
    usuario: UsuarioEntity;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    fechaCreacion: Date;
}

