import {
    Entity,
    Column,
    PrimaryGeneratedColumn,
    ManyToOne,
    OneToMany,
    JoinColumn,
    type Relation,
} from 'typeorm'
import { UsuarioEntity } from '../../../usuario/infrastructure/typeorm/usuario.entity.js'
import { NotificacionCanalEnvioEntity } from './notificacion-canal-envio.entity.js'

@Entity('notificaciones')
export class NotificacionEntity {
    @PrimaryGeneratedColumn({ primaryKeyConstraintName: 'pk_notificaciones' })
    id: number

    @Column({ type: 'varchar', length: 100 })
    titulo: string

    @Column({ type: 'text' })
    contenido: string

    @ManyToOne(() => UsuarioEntity, (usuario) => usuario.notificaciones, {
        nullable: false,
        onDelete: 'RESTRICT',
    })
    @JoinColumn({
        name: 'creado_por_id_usuario',
        foreignKeyConstraintName: 'fk_notificaciones_creado_por_id_usuario',
    })
    creadoPor: Relation<UsuarioEntity>

    @Column({
        name: 'fecha_creacion',
        type: 'timestamp',
        default: () => 'CURRENT_TIMESTAMP',
    })
    fechaCreacion: Date

    @OneToMany(
        () => NotificacionCanalEnvioEntity,
        (canalEnvio) => canalEnvio.notificacion
    )
    canalesEnvio: Relation<NotificacionCanalEnvioEntity[]>
}
