import { PartialType, PickType } from '@nestjs/swagger'
import { CrearUsuarioDto } from './crear-usuario.dto.js'

/** PUT: el email no se puede modificar, solo el password. */
export class ActualizarUsuarioDto extends PickType(CrearUsuarioDto, [
    'password', 'isActive'
] as const) {}

/** PATCH: igual que el anterior, pero con todos los campos opcionales. */
export class ActualizarParcialUsuarioDto extends PartialType(
    ActualizarUsuarioDto
) {}
