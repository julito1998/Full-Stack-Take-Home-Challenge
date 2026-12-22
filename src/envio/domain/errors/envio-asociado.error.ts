import { RecursoEnUsoError } from '../../../common/errors/recurso-en-uso.error.js'

export class EnvioAsociadoError extends RecursoEnUsoError {
    constructor() {
        super('El envío está asociado a una o más notificaciones')
    }
}
