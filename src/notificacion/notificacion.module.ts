import { Module } from '@nestjs/common'
import { NotificacionController } from './notificacion.controller.js'
import { TypeOrmModule } from '@nestjs/typeorm'
import { NotificacionService } from './notificacion.service.js'
import { NotificacionEntity } from './infrastructure/typeorm/notificacion.entity.js'
import { NotificacionRepository } from './domain/notificacion.repository.abstract.js'
import { NotificacionTypeOrmRepository } from './infrastructure/typeorm/notificacion.repository.js'

@Module({
    imports: [TypeOrmModule.forFeature([NotificacionEntity])],
    providers: [
        NotificacionService,
        // El contrato es el token; la implementación con TypeORM se elige aquí.
        {
            provide: NotificacionRepository,
            useClass: NotificacionTypeOrmRepository,
        },
    ],
    controllers: [NotificacionController],
})
export class NotificacionModule {}
