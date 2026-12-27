import { ApiProperty } from '@nestjs/swagger'
import { Expose } from 'class-transformer'
import { EstadoEnvio } from '../../../domain/enums/estado-envio.enum.js'

export class RespuestaEnvioDto {
    @ApiProperty({ type: Number })
    @Expose()
    id: number

    @ApiProperty()
    @Expose()
    remitente: string

    @ApiProperty()
    @Expose()
    mensaje: string

    @ApiProperty()
    @Expose()
    destinatario: string

    @ApiProperty({ enum: EstadoEnvio })
    @Expose()
    estado: EstadoEnvio

    @ApiProperty({ type: String, nullable: true })
    @Expose()
    numero: string | null

    @ApiProperty({ type: () => Date, nullable: true })
    @Expose()
    fecha: Date | null

    @ApiProperty({ type: () => Date })
    @Expose()
    fechaCreacion: Date
}
