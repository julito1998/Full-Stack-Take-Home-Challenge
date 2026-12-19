import { RecursoNoEncontradoError } from '../../../common/errors/recurso-no-encontrado.error.js'

export class NotificacionNoEncontradaError extends RecursoNoEncontradoError {
    constructor() {
        super('Notificación no encontrada')
    }
}
