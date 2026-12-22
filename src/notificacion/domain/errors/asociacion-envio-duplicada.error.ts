import { RecursoDuplicadoError } from '../../../common/errors/recurso-duplicado.error.js'

export class AsociacionEnvioDuplicadaError extends RecursoDuplicadoError {
    constructor() {
        super('El envío ya está asociado a la notificación con ese canal')
    }
}
