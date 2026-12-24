import { RecursoNoEncontradoError } from '../../../common/domain/errors/recurso-no-encontrado.error.js'

export class UsuarioNoEncontradoError extends RecursoNoEncontradoError {
    constructor(campo?: string) {
        super('Usuario no encontrado', campo)
    }
}