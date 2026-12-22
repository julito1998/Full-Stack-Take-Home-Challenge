import { RecursoEnUsoError } from '../../../common/errors/recurso-en-uso.error.js'

export class UsuarioConNotificacionesError extends RecursoEnUsoError {
    constructor() {
        super('El usuario tiene notificaciones creadas')
    }
}
