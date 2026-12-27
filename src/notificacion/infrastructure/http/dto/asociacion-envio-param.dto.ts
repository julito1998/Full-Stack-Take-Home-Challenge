import { ApiProperty } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import { IsInt, Min } from 'class-validator'
import { IdParamDto } from '../../../../common/infrastructure/dto/id-param.dto.js'

export class AsociacionEnvioParamDto extends IdParamDto {
    @ApiProperty({ minimum: 1 })
    @Type(() => Number)
    @IsInt()
    @Min(1)
    idAsociacion: number
}
