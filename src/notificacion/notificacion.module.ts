import { Module } from '@nestjs/common'
import { NotificacionController } from './infrastructure/http/notificacion.controller.js'
import { TypeOrmModule } from '@nestjs/typeorm'
import { NotificacionService } from './application/notificacion.service.js'
import { NotificacionEntity } from './infrastructure/typeorm/notificacion.entity.js'
import { NotificacionCanalEnvioEntity } from './infrastructure/typeorm/notificacion-canal-envio.entity.js'
import { NotificacionRepository } from './domain/puertos/notificacion.repository.abstract.js' 
import { NotificacionTypeOrmRepository } from './infrastructure/typeorm/notificacion.repository.js'
import { EnvioModule } from '../envio/envio.module.js'

@Module({
    imports: [
        TypeOrmModule.forFeature([
            NotificacionEntity,
            NotificacionCanalEnvioEntity,
        ]),
        EnvioModule,
    ],
    providers: [
        NotificacionService,
        {
            provide: NotificacionRepository,
            useClass: NotificacionTypeOrmRepository,
        },
    ],
    controllers: [NotificacionController],
})
export class NotificacionModule {}
