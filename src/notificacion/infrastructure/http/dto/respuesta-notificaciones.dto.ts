import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Expose, Type } from 'class-transformer'
import { RespuestaCreadorNotificacionDto } from './respuesta-creador-notificacion.dto.js'
import { RespuestaNotificacionEnvioDto } from './respuesta-notificacion-envio.dto.js'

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
    @ApiPropertyOptional({ type: () => [RespuestaNotificacionEnvioDto] })
    @Expose()
    @Type(() => RespuestaNotificacionEnvioDto)
    envios?: RespuestaNotificacionEnvioDto[]
}
