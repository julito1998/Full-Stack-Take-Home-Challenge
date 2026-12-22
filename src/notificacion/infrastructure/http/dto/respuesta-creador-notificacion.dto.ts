import { ApiProperty } from '@nestjs/swagger'
import { Expose } from 'class-transformer'

/** Usuario que creó la notificación: solo id, nombre y email. */
export class RespuestaCreadorNotificacionDto {
    @ApiProperty()
    @Expose()
    id: number

    @ApiProperty()
    @Expose()
    nombre: string

    @ApiProperty()
    @Expose()
    email: string
}
