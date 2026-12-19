import { BadRequestException, ValidationError } from '@nestjs/common'
import type { ErrorCampoDto } from './respuesta-error.dto.js'

/** Aplana los errores (con hijos anidados) a una lista de { campo, mensajes }. */
function aplanarErrores(errores: ValidationError[], prefijo = ''): ErrorCampoDto[] {
    return errores.flatMap((e) => {
        const campo = prefijo ? `${prefijo}.${e.property}` : e.property
        const propios = e.constraints
            ? [{ campo, mensajes: Object.values(e.constraints) }]
            : []
        return [...propios, ...aplanarErrores(e.children ?? [], campo)]
    })
}

/** exceptionFactory del ValidationPipe: 400 con message[] y errores por campo. */
export function erroresDeValidacion(
    errores: ValidationError[]
): BadRequestException {
    const porCampo = aplanarErrores(errores)
    return new BadRequestException({
        message: porCampo.flatMap((e) => e.mensajes),
        errores: porCampo,
    })
}
