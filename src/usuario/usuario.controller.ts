import {
    Body,
    Controller,
    Delete,
    Get,
    HttpCode,
    Param,
    Patch,
    Post,
    Put,
    Query,
    SerializeOptions,
} from '@nestjs/common'
import { UsuarioService } from './usuario.service.js'
import { CrearUsuarioDto } from './dto/crear-usuario.dto.js'
import {
    ActualizarParcialUsuarioDto,
    ActualizarUsuarioDto,
} from './dto/actualizar-usuario.dto.js'
import { RespuestaUsuarioDto } from './dto/respuesta-usuario.dto.js'
import { IdParamDto } from '../common/dto/id-param.dto.js'
import { PaginacionQueryDto } from '../common/dto/paginacion-query.dto.js'

// Los handlers devuelven el modelo de dominio; ClassSerializerInterceptor (global)
// lo convierte a RespuestaUsuarioDto y descarta lo que no tenga @Expose().
@Controller('usuario')
@SerializeOptions({ type: RespuestaUsuarioDto, excludeExtraneousValues: true })
export class UsuarioController {
    constructor(private usuarioService: UsuarioService) {}

    @Get()
    findAll(
        @Query() query: PaginacionQueryDto
    ): Promise<RespuestaUsuarioDto[]> {
        return this.usuarioService.findAll(query.page, query.limit)
    }

    @Get(':id')
    findOne(@Param() params: IdParamDto): Promise<RespuestaUsuarioDto> {
        return this.usuarioService.findOne(params.id)
    }

    @Post()
    @HttpCode(201)
    create(@Body() createUsuarioDto: CrearUsuarioDto): Promise<void> {
        return this.usuarioService.create(createUsuarioDto)
    }

    @Put(':id')
    @HttpCode(204)
    replace(
        @Param() params: IdParamDto,
        @Body() actualizarUsuarioDto: ActualizarUsuarioDto
    ): Promise<void> {
        return this.usuarioService.replace(
            params.id,
            actualizarUsuarioDto
        )
    }

    @Patch(':id')
    @HttpCode(204)
    update(
        @Param() params: IdParamDto,
        @Body() actualizarParcialUsuarioDto: ActualizarParcialUsuarioDto
    ): Promise<void> {
        return this.usuarioService.update(
            params.id,
            actualizarParcialUsuarioDto
        )
    }

    @Delete(':id')
    @HttpCode(204)
    remove(@Param() params: IdParamDto): Promise<void> {
        return this.usuarioService.remove(params.id)
    }
}
