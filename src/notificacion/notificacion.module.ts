import { Module } from '@nestjs/common'
import { NotificacionController } from './infrastructure/http/notificacion.controller.js'
import { TypeOrmModule } from '@nestjs/typeorm'
import { NotificacionService } from './application/notificacion.service.js'
import { NotificacionEntity } from './infrastructure/typeorm/notificacion.entity.js'
import { NotificacionRepository } from './domain/notificacion.repository.abstract.js'
import { NotificacionTypeOrmRepository } from './infrastructure/typeorm/notificacion.repository.js'

@Module({
    imports: [TypeOrmModule.forFeature([NotificacionEntity])],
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
