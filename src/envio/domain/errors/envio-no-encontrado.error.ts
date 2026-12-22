import { RecursoNoEncontradoError } from '../../../common/errors/recurso-no-encontrado.error.js'

export class EnvioNoEncontradoError extends RecursoNoEncontradoError {
    constructor(campo?: string) {
        super('Envío no encontrado', campo)
    }
}
