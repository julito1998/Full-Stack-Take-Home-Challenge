import { RecursoEnUsoError } from '../../../common/errors/recurso-en-uso.error.js'

export class NotificacionConEnviosError extends RecursoEnUsoError {
    constructor() {
        super('La notificación tiene envíos asociados')
    }
}
