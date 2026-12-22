import { PartialType, PickType } from '@nestjs/swagger'
import { CrearEnvioDto } from './crear-envio.dto.js'

export class ActualizarEnvioDto extends PickType(CrearEnvioDto, [
    'remitente',
    'mensaje',
    'destinatario',
    'numero',
    'fecha',
] as const) {}

export class ActualizarParcialEnvioDto extends PartialType(
    ActualizarEnvioDto
) {}
