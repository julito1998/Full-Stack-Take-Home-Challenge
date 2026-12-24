import { RecursoNoEncontradoError } from '../../../common/domain/errors/recurso-no-encontrado.error.js'

export class NotificacionNoEncontradaError extends RecursoNoEncontradoError {
    constructor() {
        super('Notificación no encontrada')
    }
}
