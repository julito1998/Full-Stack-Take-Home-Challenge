import { PartialType, PickType } from '@nestjs/swagger'
import { CrearUsuarioDto } from './crear-usuario.dto.js'

export class ActualizarUsuarioDto extends PickType(CrearUsuarioDto, [
    'nombre',
    'password',
    'isActive',
] as const) {}

export class ActualizarParcialUsuarioDto extends PartialType(
    ActualizarUsuarioDto
) {}
