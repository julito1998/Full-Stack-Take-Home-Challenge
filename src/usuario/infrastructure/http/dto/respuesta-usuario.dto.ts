import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Expose, Type } from 'class-transformer'
import { RespuestaNotificacionesDto } from '../../../../notificacion/infrastructure/http/dto/respuesta-notificaciones.dto.js'

export class RespuestaUsuarioDto {
    @ApiProperty()
    @Expose()
    id: number

    @ApiProperty()
    @Expose()
    email: string

    @ApiProperty()
    @Expose()
    nombre: string

    @ApiProperty()
    @Expose()
    isActive: boolean

    // Solo viene cuando la relación fue cargada (p. ej. en GET /usuario/:id).
    @ApiPropertyOptional({ type: () => [RespuestaNotificacionesDto] })
    @Expose()
    @Type(() => RespuestaNotificacionesDto)
    notificaciones?: RespuestaNotificacionesDto[]
}
