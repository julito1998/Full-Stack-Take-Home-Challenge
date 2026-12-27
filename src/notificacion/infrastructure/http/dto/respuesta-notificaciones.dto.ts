import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Expose, Type } from 'class-transformer'
import { RespuestaCreadorNotificacionDto } from './respuesta-creador-notificacion.dto.js'
import { RespuestaEnvioDto } from '../../../../envio/infrastructure/http/dto/respuesta-envio.dto.js'

export class RespuestaNotificacionesDto {
    @ApiProperty({ type: Number })
    @Expose()
    id: number

    @ApiProperty()
    @Expose()
    titulo: string

    @ApiProperty()
    @Expose()
    contenido: string

    @ApiProperty({ type: () => Date })
    @Expose()
    fechaCreacion: Date

    @ApiPropertyOptional({ type: () => RespuestaCreadorNotificacionDto })
    @Expose()
    @Type(() => RespuestaCreadorNotificacionDto)
    creadoPor?: RespuestaCreadorNotificacionDto

    // Solo viene cuando la relación fue cargada (GET /notificaciones y /notificaciones/:id).
    @ApiPropertyOptional({ type: () => [RespuestaEnvioDto] })
    @Expose()
    @Type(() => RespuestaEnvioDto)
    envios?: RespuestaEnvioDto[]
}
