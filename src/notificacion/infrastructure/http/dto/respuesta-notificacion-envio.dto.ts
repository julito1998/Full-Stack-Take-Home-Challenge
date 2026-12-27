import { ApiProperty } from '@nestjs/swagger'
import { Expose, Type } from 'class-transformer'
import { CanalEnvio } from '../../../../envio/domain/enums/canal-envio.enum.js'
import { RespuestaEnvioDto } from '../../../../envio/infrastructure/http/dto/respuesta-envio.dto.js'

/** Un envío asociado a la notificación, con el canal de la asociación. */
export class RespuestaNotificacionEnvioDto {
    @ApiProperty({ type: Number, description: 'Id de la asociación' })
    @Expose()
    id: number

    @ApiProperty({ enum: CanalEnvio })
    @Expose()
    canal: CanalEnvio

    @ApiProperty({ type: () => RespuestaEnvioDto })
    @Expose()
    @Type(() => RespuestaEnvioDto)
    envio: RespuestaEnvioDto
}
