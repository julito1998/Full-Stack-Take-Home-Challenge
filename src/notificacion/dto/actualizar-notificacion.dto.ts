import { PartialType, PickType } from '@nestjs/swagger'
import { CrearNotificacionDto } from './crear-notificacion.dto.js'

/** PUT: el usuario no se puede cambiar, solo título, contenido y canal. */
export class ActualizarNotificacionDto extends PickType(CrearNotificacionDto, [
    'titulo',
    'contenido',
    'canal',
] as const) {}

/** PATCH: igual que el anterior, pero con todos los campos opcionales. */
export class ActualizarParcialNotificacionDto extends PartialType(
    ActualizarNotificacionDto
) {}
