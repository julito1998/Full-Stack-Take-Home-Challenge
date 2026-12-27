import { RecursoNoEncontradoError } from '../../../common/domain/errors/recurso-no-encontrado.error.js'

export class AsociacionEnvioNoEncontradaError extends RecursoNoEncontradoError {
    constructor() {
        super('Asociación entre la notificación y el envío no encontrada')
    }
}
