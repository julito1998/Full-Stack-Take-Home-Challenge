import { ApiProperty } from '@nestjs/swagger'
import { Transform } from 'class-transformer'
import {
    IsEmail,
    IsOptional,
    IsString,
    MaxLength,
    MinLength,
} from 'class-validator'

export class CrearUsuarioDto {
    @ApiProperty({
        maxLength: 255,
        description: 'Se guarda sin espacios alrededor y en minúsculas',
    })
    @Transform(({ value }: { value: unknown }) =>
        typeof value === 'string' ? value.trim().toLowerCase() : value
    )
    @IsEmail()
    @MaxLength(255)
    email: string

    @ApiProperty({ maxLength: 100 })
    @IsString()
    @MaxLength(100)
    nombre: string

    @ApiProperty({ minLength: 8, maxLength: 50 })
    @IsString()
    @MinLength(8)
    @MaxLength(50)
    password: string

    @Transform(({ value }: { value: unknown }) =>
        value === undefined ? true : value
    )
    @ApiProperty({ required: false })
    @IsOptional()
    isActive: boolean
}
