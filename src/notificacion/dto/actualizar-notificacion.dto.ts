import { PartialType, PickType } from '@nestjs/swagger'
import { CrearNotificacionDto } from './crear-notificacion.dto.js'

export class ActualizarNotificacionDto extends PickType(CrearNotificacionDto, [
    'titulo',
    'contenido',
    'canal',
] as const) {}

export class ActualizarParcialNotificacionDto extends PartialType(ActualizarNotificacionDto) {}