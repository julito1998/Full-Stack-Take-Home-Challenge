import { Module } from '@nestjs/common';
import { NotificacionController } from './notificacion.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotificacionService } from './notificacion.service.js';
import { NotificacionEntity } from './notificacion.entity.js';

@Module({
    imports: [TypeOrmModule.forFeature([NotificacionEntity])],
    providers: [NotificacionService],
    controllers: [NotificacionController],
})
export class NotificacionModule {}
