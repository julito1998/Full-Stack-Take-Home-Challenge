import {
    Entity,
    Column,
    PrimaryGeneratedColumn,
    ManyToOne,
    JoinColumn,
    Unique,
    type Relation,
} from 'typeorm'
import { NotificacionEntity } from './notificacion.entity.js'
import { EnvioEntity } from '../../../envio/infrastructure/typeorm/envio.entity.js'
import { CanalEnvio } from '../../../envio/domain/enums/canal-envio.enum.js'

/** Tabla intermedia N a N entre notificaciones y envíos, con el canal por el que se envía. */
@Entity('notificaciones_canal_envio')
@Unique('uq_notificaciones_canal_envio', ['notificacion', 'envio', 'canal'])
export class NotificacionCanalEnvioEntity {
    @PrimaryGeneratedColumn({
        primaryKeyConstraintName: 'pk_notificaciones_canal_envio',
    })
    id: number

    @Column({
        type: 'enum',
        enum: CanalEnvio,
    })
    canal: CanalEnvio

    @ManyToOne(
        () => NotificacionEntity,
        (notificacion) => notificacion.canalesEnvio,
        { nullable: false, onDelete: 'RESTRICT' }
    )
    @JoinColumn({
        name: 'id_notificacion',
        foreignKeyConstraintName:
            'fk_notificaciones_canal_envio_id_notificacion',
    })
    notificacion: Relation<NotificacionEntity>

    @ManyToOne(() => EnvioEntity, { nullable: false, onDelete: 'RESTRICT' })
    @JoinColumn({
        name: 'id_envio',
        foreignKeyConstraintName: 'fk_notificaciones_canal_envio_id_envio',
    })
    envio: Relation<EnvioEntity>
}
