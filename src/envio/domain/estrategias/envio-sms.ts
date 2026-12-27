import { CanalEnvio } from '../enums/canal-envio.enum.js'
import { EnvioRepository } from '../puertos/envio.repository.abstract.js'
import { ServicioSms } from '../puertos/servicio-sms.abstract.js'
import { EnvioBase, DatosEstrategiaEnvio } from './envio-base.js'
import { DatosEnvioInvalidosError } from '../errors/datos-envio-invalidos.error.js'
import { esNumeroTelefonoValido } from '../../../common/domain/validaciones/es-numero-telefono-valido.js'
import { EstadoEnvio } from '../enums/estado-envio.enum.js'

export class EnvioSms extends EnvioBase {
    protected readonly canal = CanalEnvio.SMS
    protected readonly numero?: string
    protected readonly fecha?: Date

    constructor(
        datos: DatosEstrategiaEnvio,
        envioRepository: EnvioRepository,
        private readonly servicioSms: ServicioSms
    ) {
        // El SMS lleva solo el contenido, sin el título.
        super({ ...datos, mensaje: datos.contenido }, envioRepository)
        this.numero = datos.numero
        this.fecha = datos.fecha
    }

    protected validarCanal(): Promise<void> {
        if (!this.numero || !esNumeroTelefonoValido(this.numero)) {
            throw new DatosEnvioInvalidosError(
                'numero es obligatorio y debe tener entre 7 y 15 dígitos (con + opcional)',
                'numero'
            )
        }

        if (!this.mensaje || this.mensaje.trim().length == 0) {
            throw new DatosEnvioInvalidosError(
                'contenido es obligatorio',
                'contenido'
            )
        }

        if (this.mensaje.length > 160) {
            throw new DatosEnvioInvalidosError(
                'contenido no debe superar los 160 caracteres',
                'contenido'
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
            fecha: this.fecha!,
            numero: this.numero!,
        })
    }

    protected enviarCanal(): Promise<void> {
        return this.servicioSms.enviar({
            numero: this.numero!,
            mensaje: this.mensaje,
        })
    }
}
