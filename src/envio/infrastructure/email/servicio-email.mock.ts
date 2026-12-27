import { Injectable, Logger } from '@nestjs/common'
import {
    Email,
    ServicioEmail,
} from '../../domain/puertos/servicio-email.abstract.js'

/** Simula el envío de emails: solo escribe en el log. Se reemplaza por un proveedor real cuando haga falta. */
@Injectable()
export class ServicioEmailMock implements ServicioEmail {
    private readonly logger = new Logger(ServicioEmailMock.name)

    enviar(email: Email): Promise<void> {
        this.logger.log(
            `[EMAIL simulado] de=${email.de} para=${email.para} asunto="${email.asunto}"`
        )
        return Promise.resolve()
    }
}
