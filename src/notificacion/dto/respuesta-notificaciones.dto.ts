import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Expose, Type } from 'class-transformer'
import { RespuestaUsuarioDto } from '../../usuario/dto/respuesta-usuario.dto.js'
import { CanalNotificacion } from '../domain/notificacion.model.js'

/**
 * Forma de la respuesta de una notificación. La serializa `ClassSerializerInterceptor`
 * con `excludeExtraneousValues: true`: solo salen las propiedades con `@Expose()`.
 */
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

    @ApiProperty({ enum: CanalNotificacion })
    @Expose()
    canal: CanalNotificacion

    // Solo viene cuando la relación fue cargada (no cuando se anida en un usuario).
    @ApiPropertyOptional({ type: () => RespuestaUsuarioDto })
    @Expose()
    @Type(() => RespuestaUsuarioDto)
    usuario?: RespuestaUsuarioDto
}
