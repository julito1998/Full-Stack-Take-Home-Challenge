import {
    Entity,
    Column,
    PrimaryGeneratedColumn,
    ManyToOne,
    type Relation,
} from 'typeorm'
import { UsuarioEntity } from '../../../usuario/infrastructure/typeorm/usuario.entity.js'
import { CanalNotificacion } from '../../domain/notificacion.model.js'

@Entity('notificaciones')
export class NotificacionEntity {
    @PrimaryGeneratedColumn()
    id: number

    @Column({ type: 'varchar', length: 100 })
    titulo: string

    @Column({ type: 'varchar', length: 255 })
    contenido: string

    @Column({ type: 'enum', enum: CanalNotificacion })
    canal: CanalNotificacion

    @ManyToOne(() => UsuarioEntity, (usuario) => usuario.notificaciones, {
        onDelete: 'CASCADE',
    })
    usuario: Relation<UsuarioEntity>

    @Column({ name : 'fecha_creacion', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    fechaCreacion: Date
}
