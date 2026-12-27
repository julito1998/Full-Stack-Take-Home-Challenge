import { DatosInvalidosError } from '../../../common/domain/errors/datos-invalidos.error.js'

/** El canal rechaza los datos del envío (segunda barrera después de la validación del DTO). */
export class DatosEnvioInvalidosError extends DatosInvalidosError {}
