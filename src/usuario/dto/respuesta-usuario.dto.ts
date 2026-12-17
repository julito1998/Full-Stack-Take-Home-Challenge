import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Expose, Type } from 'class-transformer'
import { RespuestaNotificacionesDto } from '../../notificacion/dto/respuesta-notificaciones.dto.js'

/**
 * Forma de la respuesta de un usuario. La serializa `ClassSerializerInterceptor` con
 * `excludeExtraneousValues: true`: solo salen las propiedades marcadas con `@Expose()`,
 * así que `password` nunca llega al cliente.
 */
export class RespuestaUsuarioDto {
    @ApiProperty()
    @Expose()
    id: number

    @ApiProperty()
    @Expose()
    email: string

    @ApiProperty()
    @Expose()
    isActive: boolean

    // Solo viene cuando la relación fue cargada (p. ej. en GET /usuario/:id).
    @ApiPropertyOptional({ type: () => [RespuestaNotificacionesDto] })
    @Expose()
    @Type(() => RespuestaNotificacionesDto)
    notificaciones?: RespuestaNotificacionesDto[]
}
