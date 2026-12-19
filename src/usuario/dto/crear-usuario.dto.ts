import { ApiProperty } from '@nestjs/swagger'
import { Transform } from 'class-transformer'
import { IsEmail, IsOptional, IsString, MaxLength, MinLength } from 'class-validator'

export class CrearUsuarioDto {
    @ApiProperty({
        maxLength: 150,
        description: 'Se guarda sin espacios alrededor y en minúsculas',
    })
    
    @Transform(({ value }: { value: unknown }) =>
        typeof value === 'string' ? value.trim().toLowerCase() : value
    )
    @IsEmail()
    @MaxLength(150)
    email: string

    @ApiProperty({ minLength: 8, maxLength: 30 })
    @IsString()
    @MinLength(8)
    @MaxLength(30)
    password: string


    @Transform(({ value }: { value: unknown }) =>
        value === undefined ? true : value
    )
    @ApiProperty({required : false})
    @IsOptional()
    isActive: boolean
}