import { RecursoDuplicadoError } from '../../../common/domain/errors/recurso-duplicado.error.js'

export class EmailYaRegistradoError extends RecursoDuplicadoError {
    constructor() {
        super('El email ya está registrado', 'email')
    }
}
