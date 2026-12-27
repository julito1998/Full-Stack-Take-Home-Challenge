import { Injectable } from '@nestjs/common'
import { CanalEnvio } from '../domain/enums/canal-envio.enum.js'
import { EnvioInterface } from '../domain/estrategias/envio.interface.js'
import { EnvioRepository } from '../domain/puertos/envio.repository.abstract.js'
import { ServicioEmail } from '../domain/puertos/servicio-email.abstract.js'
import { ServicioSms } from '../domain/puertos/servicio-sms.abstract.js'
import { DatosEstrategiaEnvio } from '../domain/estrategias/envio-base.js'
import { EnvioEmail } from '../domain/estrategias/envio-email.js'
import { EnvioSms } from '../domain/estrategias/envio-sms.js'
import { EnvioNotificacionInterna } from '../domain/estrategias/envio-notificacion-interna.js'
import { UsuarioRepository } from '../../usuario/domain/puertos/usuario.repository.abstract.js'

/** Elige la estrategia de envío según el canal. */
@Injectable()
export class EstrategiaEnvioFactory {
    constructor(
        private readonly envioRepository: EnvioRepository,
        private readonly servicioEmail: ServicioEmail,
        private readonly servicioSms: ServicioSms,
        private readonly usuarioRepository: UsuarioRepository
    ) {}

    crear(canal: CanalEnvio, datos: DatosEstrategiaEnvio): EnvioInterface {
        const estrategias: Record<CanalEnvio, EnvioInterface> = {
            EMAIL: new EnvioEmail(
                datos,
                this.envioRepository,
                this.servicioEmail
            ),
            SMS: new EnvioSms(
                datos, 
                this.envioRepository, 
                this.servicioSms
            ),
            NOTIFICACION_INTERNA: new EnvioNotificacionInterna(
                datos,
                this.envioRepository,
                this.usuarioRepository
            ),
        }

        return estrategias[canal];
    }
}
