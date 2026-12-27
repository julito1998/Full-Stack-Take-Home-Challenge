import { RecursoEnUsoError } from '../../../common/domain/errors/recurso-en-uso.error.js'

export class NotificacionConEnviosError extends RecursoEnUsoError {
    constructor() {
        super('La notificación tiene envíos asociados')
    }
}
