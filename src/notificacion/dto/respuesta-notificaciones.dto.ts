import { ApiProperty } from "@nestjs/swagger"
import { RespuestaUsuarioDto } from "../../usuario/dto/respuesta-usuario.dto.js"
import { CanalNotificacion } from "../notificacion.entity.js"

export class RespuestaNotificacionesDto {
    @ApiProperty({type: Number})
    id: number

    @ApiProperty()
    titulo: string

    @ApiProperty()
    contenido: string

    @ApiProperty({type: () => Date})
    fechaCreacion: Date

    @ApiProperty({ enum: CanalNotificacion })
    canal: CanalNotificacion

    @ApiProperty({ type: () => RespuestaUsuarioDto })
    usuario: RespuestaUsuarioDto
}