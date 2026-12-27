import {
    Entity,
    Column,
    PrimaryGeneratedColumn,
    ManyToOne,
    JoinColumn,
    Index,
    type Relation,
} from 'typeorm'
import { EstadoEnvio } from '../../domain/enums/estado-envio.enum.js'
import { CanalEnvio } from '../../domain/enums/canal-envio.enum.js'
import { NotificacionEntity } from '../../../notificacion/infrastructure/typeorm/notificacion.entity.js'

@Entity('envios')
@Index('idx_envios_id_notificacion', ['idNotificacion'])
export class EnvioEntity {
    @PrimaryGeneratedColumn({ primaryKeyConstraintName: 'pk_envios' })
    id: number

    @Column({ name: 'id_notificacion', type: 'int' })
    idNotificacion: number

    @ManyToOne(
        () => NotificacionEntity,
        (notificacion) => notificacion.envios,
        { nullable: false, onDelete: 'CASCADE' }
    )
    @JoinColumn({
        name: 'id_notificacion',
        foreignKeyConstraintName: 'fk_envios_id_notificacion',
    })
    notificacion: Relation<NotificacionEntity>

    @Column({ type: 'enum', enum: CanalEnvio })
    canal: CanalEnvio

    @Column({ type: 'varchar', length: 150 })
    remitente: string

    @Column({ type: 'text' })
    mensaje: string

    @Column({ type: 'varchar', length: 150 })
    destinatario: string

    @Column({
        type: 'enum',
        enum: EstadoEnvio,
        default: EstadoEnvio.PENDIENTE,
    })
    estado: EstadoEnvio

    @Column({ type: 'varchar', length: 50, nullable: true })
    numero: string | null

    @Column({ type: 'timestamp', nullable: true })
    fecha: Date | null

    @Column({
        name: 'fecha_creacion',
        type: 'timestamp',
        default: () => 'CURRENT_TIMESTAMP',
    })
    fechaCreacion: Date
}
