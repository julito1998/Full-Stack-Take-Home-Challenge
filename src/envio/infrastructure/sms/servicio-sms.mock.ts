import { Injectable, Logger } from '@nestjs/common'
import { Sms, ServicioSms } from '../../domain/puertos/servicio-sms.abstract.js'

/** Simula el envío de SMS: solo escribe en el log. Se reemplaza por un proveedor real cuando haga falta. */
@Injectable()
export class ServicioSmsMock implements ServicioSms {
    private readonly logger = new Logger(ServicioSmsMock.name)

    enviar(sms: Sms): Promise<void> {
        this.logger.log(`[SMS simulado] numero=${sms.numero}`)
        return Promise.resolve()
    }
}
