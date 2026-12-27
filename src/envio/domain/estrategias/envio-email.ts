import { CanalEnvio } from '../enums/canal-envio.enum.js'
import { EnvioRepository } from '../puertos/envio.repository.abstract.js'
import { ServicioEmail } from '../puertos/servicio-email.abstract.js'
import { EnvioBase, DatosEstrategiaEnvio } from './envio-base.js'
import { DatosEnvioInvalidosError } from '../errors/datos-envio-invalidos.error.js'
import { esEmailValido } from '../../../common/domain/validaciones/es-email-valido.js'
import { EstadoEnvio } from '../enums/estado-envio.enum.js'

export class EnvioEmail extends EnvioBase {
    protected readonly canal = CanalEnvio.EMAIL

    constructor(
        datos: DatosEstrategiaEnvio,
        envioRepository: EnvioRepository,
        private readonly servicioEmail: ServicioEmail
    ) {
        super(datos, envioRepository)
    }

    protected validarCanal(): Promise<void> {
        if (!esEmailValido(this.destinatario)) {
            throw new DatosEnvioInvalidosError(
                'El destinatario debe ser un email válido',
                'destinatario'
            )
        }
        return Promise.resolve()
    }

    protected registrarCanal(): Promise<number> {
        return this.envioRepository.registrar({
            idNotificacion: this.idNotificacion,
            canal: this.canal,
            remitente: this.remitente,
            destinatario: this.destinatario,
            mensaje: this.mensaje,
            estado: EstadoEnvio.REGISTRADO,
        })
    }

    protected enviarCanal(): Promise<void> {
        return this.servicioEmail.enviar({
            de: this.remitente,
            para: this.destinatario,
            asunto: this.asunto,
            cuerpo: this.mensaje,
        })
    }
}
