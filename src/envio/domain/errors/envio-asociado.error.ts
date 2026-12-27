import { RecursoEnUsoError } from '../../../common/domain/errors/recurso-en-uso.error.js'

export class EnvioAsociadoError extends RecursoEnUsoError {
    constructor() {
        super('El envío está asociado a una o más notificaciones')
    }
}
