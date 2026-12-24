import { ArgumentsHost, Catch, HttpException, HttpStatus } from '@nestjs/common'
import {
    ErrorDominio,
    TipoErrorDominio,
} from '../../domain/errors/error-dominio.error.js'
import { FormatoErrorFilter } from './formato-error.filter.js'

/** Record obliga a definir un código para cada tipo (falla al compilar si no). */
const STATUS_POR_TIPO: Record<TipoErrorDominio, HttpStatus> = {
    [TipoErrorDominio.NoEncontrado]: HttpStatus.NOT_FOUND,
    [TipoErrorDominio.Duplicado]: HttpStatus.CONFLICT,
    [TipoErrorDominio.EnUso]: HttpStatus.CONFLICT,
    [TipoErrorDominio.FallaExterna]: HttpStatus.BAD_GATEWAY,
    [TipoErrorDominio.Invalido]: HttpStatus.BAD_REQUEST,
}

/** Traduce los errores de dominio a una respuesta HTTP. */
@Catch(ErrorDominio)
export class ErrorDominioFilter extends FormatoErrorFilter<ErrorDominio> {
    catch(exception: ErrorDominio, host: ArgumentsHost): void {
        const errores = exception.campo
            ? [{ campo: exception.campo, mensajes: [exception.message] }]
            : []

        this.responder(
            new HttpException(
                { message: exception.message, errores },
                STATUS_POR_TIPO[exception.tipo]
            ),
            host
        )
    }
}
