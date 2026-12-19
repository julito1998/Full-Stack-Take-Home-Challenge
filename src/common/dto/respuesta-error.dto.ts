import { ApiProperty } from '@nestjs/swagger'

export class ErrorCampoDto {
    @ApiProperty({ example: 'password' })
    campo: string

    @ApiProperty({ type: [String] })
    mensajes: string[]
}

/** Formato único de todas las respuestas de error de la API. */
export class RespuestaErrorDto {
    @ApiProperty({ type: [String] })
    message: string[]

    @ApiProperty({ example: 'Bad Request' })
    error: string

    @ApiProperty({ example: 400 })
    statusCode: number

    @ApiProperty({
        type: [ErrorCampoDto],
        description:
            'Errores asociados a un campo (vacío si el error no es de un campo)',
    })
    errores: ErrorCampoDto[]
}
