import { ApiResponseOptions } from '@nestjs/swagger'
import { RespuestaErrorDto } from '../dto/respuesta-error.dto.js'

/** Opciones de Swagger para documentar las respuestas de error (formato RespuestaErrorDto). */

export const ERROR_400: ApiResponseOptions = {
    type: RespuestaErrorDto,
    description: 'Datos inválidos (body, params o query)',
}

export const ERROR_404: ApiResponseOptions = {
    type: RespuestaErrorDto,
    description: 'El recurso no existe',
}

export const ERROR_409: ApiResponseOptions = {
    type: RespuestaErrorDto,
    description: 'Conflicto con un recurso existente',
}

export const ERROR_502: ApiResponseOptions = {
    type: RespuestaErrorDto,
    description:
        'Falló un servicio externo (por ejemplo, la entrega del envío)',
}
