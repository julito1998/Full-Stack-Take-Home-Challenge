import {
    ArgumentsHost,
    Catch,
    HttpException,
    HttpStatus,
    InternalServerErrorException,
    Logger,
} from '@nestjs/common'
import { QueryFailedError } from 'typeorm'
import {
    CodigoPostgres,
    getCodigoPostgres,
} from '../../database/postgres-errors.js'
import { FormatoErrorFilter } from './formato-error.filter.js'

interface RespuestaPostgres {
    status: HttpStatus
    mensaje: string
    loguear?: boolean
}

/** Record obliga a definir una respuesta para cada código (falla al compilar si no). */
const RESPUESTA_POR_CODIGO: Record<CodigoPostgres, RespuestaPostgres> = {
    [CodigoPostgres.RestrictViolation]: {
        status: HttpStatus.CONFLICT,
        mensaje:
            'El recurso no se puede eliminar porque otros recursos dependen de él',
    },
    [CodigoPostgres.UniqueViolation]: {
        status: HttpStatus.CONFLICT,
        mensaje: 'El recurso ya existe',
    },
    [CodigoPostgres.ForeignKeyViolation]: {
        status: HttpStatus.CONFLICT,
        mensaje: 'La operación viola una relación con otro recurso',
    },
    [CodigoPostgres.CheckViolation]: {
        status: HttpStatus.CONFLICT,
        mensaje: 'La operación viola una restricción de integridad',
    },
    [CodigoPostgres.QueryCanceled]: {
        status: HttpStatus.SERVICE_UNAVAILABLE,
        mensaje: 'La operación tardó demasiado, intentá de nuevo más tarde',
        loguear: true,
    },
}

/**
Cubre dos casos:
1-Violación de una restricción conocida que un repositorio no tradujo. 
Por ejemplo, mañana se agrega un UNIQUE en notificaciones y nos olvidamos de agregar el catch. 
En vez de un 500, el cliente recibe un 409 genérico ("El recurso ya existe") con el formato.
2-Cualquier otro error de base (tabla inexistente, sintaxis, timeout). 
Se loguea con el stack y responde 500 con el formato.
 */
@Catch(QueryFailedError)
export class QueryFailedFilter extends FormatoErrorFilter<QueryFailedError> {
    private readonly logger = new Logger(QueryFailedFilter.name)

    catch(exception: QueryFailedError, host: ArgumentsHost): void {
        this.responder(this.toHttpException(exception), host)
    }

    private toHttpException(exception: QueryFailedError): HttpException {
        const respuesta =
            RESPUESTA_POR_CODIGO[getCodigoPostgres(exception) as CodigoPostgres]
        if (respuesta) {
            if (respuesta.loguear) this.logger.warn(exception.message)
            return new HttpException(respuesta.mensaje, respuesta.status)
        }

        this.logger.error(exception.message, exception.stack)
        return new InternalServerErrorException()
    }
}
