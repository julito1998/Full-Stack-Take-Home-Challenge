import { ApiProperty } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import { IsEnum, IsInt, IsString, MaxLength, Min } from 'class-validator'
import { CanalNotificacion } from '../../../domain/notificacion.model.js'

export class CrearNotificacionDto {
    @ApiProperty({ maxLength: 100 })
    @IsString()
    @MaxLength(100)
    titulo: string

    @ApiProperty({ maxLength: 255 })
    @IsString()
    @MaxLength(255)
    contenido: string

    @ApiProperty({ enum: CanalNotificacion })
    @IsEnum(CanalNotificacion)
    canal: CanalNotificacion

    @ApiProperty({ type: Number, minimum: 1 })
    @Type(() => Number)
    @IsInt()
    @Min(1)
    usuarioId: number
}