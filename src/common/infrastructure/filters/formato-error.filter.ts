import { STATUS_CODES } from 'node:http'
import { ArgumentsHost, Catch, HttpException } from '@nestjs/common'
import { BaseExceptionFilter } from '@nestjs/core'
import type {
    ErrorCampoDto,
    RespuestaErrorDto,
} from '../dto/respuesta-error.dto.js'

/**
 * Da a todas las HttpException (validación, rutas inexistentes, JSON mal
 * formado, etc.) el mismo formato: `message` siempre es un array y `errores`
 * trae los errores por campo (vacío si no aplica).
 * Los demás filtros heredan de este para responder igual.
 */
@Catch(HttpException)
export class FormatoErrorFilter<
    T = HttpException,
> extends BaseExceptionFilter<T> {
    catch(exception: T, host: ArgumentsHost): void {
        this.responder(exception as HttpException, host)
    }

    protected responder(exception: HttpException, host: ArgumentsHost): void {
        const statusCode = exception.getStatus()
        const respuesta = exception.getResponse()
        const detalle =
            typeof respuesta === 'string'
                ? { message: respuesta }
                : (respuesta as {
                      message?: string | string[]
                      errores?: ErrorCampoDto[]
                  })

        const body: RespuestaErrorDto = {
            message: [detalle.message ?? exception.message].flat(),
            error: STATUS_CODES[statusCode] ?? 'Error',
            statusCode,
            errores: detalle.errores ?? [],
        }
        super.catch(new HttpException(body, statusCode) as T, host)
    }
}
