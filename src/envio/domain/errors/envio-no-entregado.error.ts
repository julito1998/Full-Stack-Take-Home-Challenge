import { ServicioExternoError } from '../../../common/domain/errors/servicio-externo.error.js'
import { CanalEnvio } from '../enums/canal-envio.enum.js'

/** El envío quedó registrado, pero el canal no pudo entregarlo. */
export class EnvioNoEntregadoError extends ServicioExternoError {
    constructor(canal: CanalEnvio) {
        super(`No se pudo entregar el envío por el canal ${canal}`)
    }
}
