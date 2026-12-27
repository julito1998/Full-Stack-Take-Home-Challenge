import { CanalEnvio } from '../enums/canal-envio.enum.js'
import { EnvioRepository } from '../puertos/envio.repository.abstract.js'
import { EnvioBase, DatosEstrategiaEnvio } from './envio-base.js'
import { UsuarioRepository } from '../../../usuario/domain/puertos/usuario.repository.abstract.js'
import { UsuarioNoEncontradoError } from '../../../usuario/domain/errors/usuario-no-encontrado.error.js'
import { DatosEnvioInvalidosError } from '../errors/datos-envio-invalidos.error.js'
import { esEmailValido } from '../../../common/domain/validaciones/es-email-valido.js'

export class EnvioNotificacionInterna extends EnvioBase {
    protected readonly canal = CanalEnvio.NOTIFICACION_INTERNA

    constructor(
        datos: DatosEstrategiaEnvio,
        envioRepository: EnvioRepository,
        private readonly usuarioRepository: UsuarioRepository
    ) {
        super(datos, envioRepository)
    }

    /** El destinatario es el email de un usuario activo del sistema. */
    protected async validarCanal(): Promise<void> {
        if (!esEmailValido(this.destinatario)) {
            throw new DatosEnvioInvalidosError(
                'El destinatario debe ser un email válido',
                'destinatario'
            )
        }
        const existe = await this.usuarioRepository.existsActivoByEmail(
            this.destinatario
        )
        if (!existe) {
            throw new UsuarioNoEncontradoError('destinatario')
        }
    }

    /** La entrega interna es el registro en la BD: no hay proveedor externo. */
    protected enviarCanal(): Promise<void> {
        return Promise.resolve()
    } 
}
