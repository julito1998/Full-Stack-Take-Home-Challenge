import { ApiProperty } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import { IsEnum, IsInt, Min } from 'class-validator'
import { CanalEnvio } from '../../../../envio/domain/canal-envio.enum.js'

export class AsociarEnvioDto {
    @ApiProperty({ type: Number, minimum: 1 })
    @Type(() => Number)
    @IsInt()
    @Min(1)
    idEnvio: number

    @ApiProperty({ enum: CanalEnvio })
    @IsEnum(CanalEnvio)
    canal: CanalEnvio
}
