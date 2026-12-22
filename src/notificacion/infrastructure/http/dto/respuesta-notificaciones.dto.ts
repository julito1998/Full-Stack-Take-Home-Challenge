import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Expose, Type } from 'class-transformer'
import { RespuestaUsuarioDto } from '../../../../usuario/infrastructure/http/dto/respuesta-usuario.dto.js'
import { CanalNotificacion } from '../../../domain/notificacion.model.js'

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

    @ApiPropertyOptional({ type: () => RespuestaUsuarioDto })
    @Expose()
    @Type(() => RespuestaUsuarioDto)
    usuario?: RespuestaUsuarioDto
}
