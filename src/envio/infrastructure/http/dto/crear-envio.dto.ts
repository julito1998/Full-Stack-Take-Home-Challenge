import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import { IsDate, IsOptional, IsString, MaxLength } from 'class-validator'

export class CrearEnvioDto {
    @ApiProperty({ maxLength: 150 })
    @IsString()
    @MaxLength(150)
    remitente: string

    @ApiProperty()
    @IsString()
    mensaje: string

    @ApiProperty({ maxLength: 150 })
    @IsString()
    @MaxLength(150)
    destinatario: string

    @ApiPropertyOptional({ maxLength: 50, nullable: true })
    @IsOptional()
    @IsString()
    @MaxLength(50)
    numero?: string

    @ApiPropertyOptional({ type: () => Date, nullable: true })
    @IsOptional()
    @Type(() => Date)
    @IsDate()
    fecha?: Date
}
