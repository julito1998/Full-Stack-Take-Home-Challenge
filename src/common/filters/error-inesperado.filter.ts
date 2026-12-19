import { inspect } from 'node:util'
import {
    ArgumentsHost,
    Catch,
    InternalServerErrorException,
    Logger,
} from '@nestjs/common'
import { FormatoErrorFilter } from './formato-error.filter.js'

/**
 * Última red de seguridad: atrapa cualquier error que ningún otro filtro
 * reconoció (base caída, pool de conexiones agotado, un bug en un servicio).
 * Lo loguea con el stack y responde 500 con el formato de error de la API.
 *
 * Debe registrarse PRIMERO en app.module.ts: Nest prueba los filtros globales
 * del último al primero, así que este queda con la menor prioridad.
 */
@Catch()
export class ErrorInesperadoFilter extends FormatoErrorFilter<unknown> {
    private readonly logger = new Logger(ErrorInesperadoFilter.name)

    catch(exception: unknown, host: ArgumentsHost): void {
        // inspect para que un objeto lanzado se loguee con su contenido .
        const error =
            exception instanceof Error
                ? exception
                : new Error(inspect(exception))
        this.logger.error(error.message, error.stack)

        this.responder(new InternalServerErrorException(), host)
    }
}