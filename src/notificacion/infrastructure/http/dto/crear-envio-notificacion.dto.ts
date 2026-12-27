import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import {
    IsDate,
    IsEnum,
    IsOptional,
    IsString,
    MaxLength,
} from 'class-validator'
import { CanalEnvio } from '../../../../envio/domain/enums/canal-envio.enum.js'

export class CrearEnvioNotificacionDto {
    @ApiProperty({
        enum: CanalEnvio,
        description:
            'SMS: el contenido de la notificación no puede superar los 160 caracteres.',
    })
    @IsEnum(CanalEnvio)
    canal: CanalEnvio

    @ApiProperty({
        maxLength: 150,
        description:
            'EMAIL y NOTIFICACION_INTERNA: email. SMS: nombre del contacto.',
    })
    @IsString()
    @MaxLength(150)
    destinatario: string

    @ApiPropertyOptional({
        maxLength: 50,
        description:
            'Obligatorio para SMS (7 a 15 dígitos, con + opcional). Los otros canales lo ignoran.',
    })
    @IsOptional()
    @IsString()
    @MaxLength(50)
    numero?: string

    @ApiPropertyOptional({
        type: () => Date,
        description: 'Solo SMS (opcional). Los otros canales la ignoran.',
    })
    @IsOptional()
    @Type(() => Date)
    @IsDate()
    fecha?: Date
}
