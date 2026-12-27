import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm'
import { EstadoEnvio } from '../../domain/enums/estado-envio.enum.js'

@Entity('envios')
export class EnvioEntity {
    @PrimaryGeneratedColumn({ primaryKeyConstraintName: 'pk_envios' })
    id: number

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
