import { ApiProperty } from "@nestjs/swagger";
import { RespuestaNotificacionesDto } from "../../notificacion/dto/respuesta-notificaciones.dto.js";

export class RespuestaUsuarioDto {
    @ApiProperty()
    email: string;

    @ApiProperty()
    isActive: boolean;

    @ApiProperty({ type: () => [RespuestaNotificacionesDto] })
    notificaciones: RespuestaNotificacionesDto[];
}