import { PickType } from "@nestjs/swagger";
import { CrearUsuarioDto } from "./crear-usuario.dto.js";

export class ActualizarUsuarioDto extends PickType(CrearUsuarioDto, ['password'] as const) {}
