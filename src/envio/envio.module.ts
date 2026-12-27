import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { EnvioController } from './infrastructure/http/envio.controller.js'
import { EnvioService } from './application/envio.service.js'
import { EstrategiaEnvioFactory } from './application/estrategia-envio.factory.js'
import { EnvioEntity } from './infrastructure/typeorm/envio.entity.js'
import { EnvioRepository } from './domain/puertos/envio.repository.abstract.js'
import { EnvioTypeOrmRepository } from './infrastructure/typeorm/envio.repository.js'
import { ServicioEmail } from './domain/puertos/servicio-email.abstract.js'
import { ServicioEmailMock } from './infrastructure/email/servicio-email.mock.js'
import { ServicioSms } from './domain/puertos/servicio-sms.abstract.js'
import { ServicioSmsMock } from './infrastructure/sms/servicio-sms.mock.js'
import { UsuarioModule } from '../usuario/usuario.module.js'

@Module({
    imports: [TypeOrmModule.forFeature([EnvioEntity]), UsuarioModule],
    providers: [
        EnvioService,
        EstrategiaEnvioFactory,
        { provide: EnvioRepository, useClass: EnvioTypeOrmRepository },
        { provide: ServicioEmail, useClass: ServicioEmailMock },
        { provide: ServicioSms, useClass: ServicioSmsMock },
    ],
    controllers: [EnvioController],
    exports: [EnvioRepository, EstrategiaEnvioFactory],
})
export class EnvioModule {}
