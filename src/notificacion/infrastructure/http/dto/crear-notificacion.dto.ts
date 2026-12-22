import { ApiProperty } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import { IsInt, IsString, MaxLength, Min } from 'class-validator'

export class CrearNotificacionDto {
    @ApiProperty({ maxLength: 100 })
    @IsString()
    @MaxLength(100)
    titulo: string

    @ApiProperty()
    @IsString()
    contenido: string

    @ApiProperty({ type: Number, minimum: 1 })
    @Type(() => Number)
    @IsInt()
    @Min(1)
    creadoPorIdUsuario: number
}
