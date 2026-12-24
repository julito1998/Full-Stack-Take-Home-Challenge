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
import {
    ApiBadRequestResponse,
    ApiConflictResponse,
    ApiNotFoundResponse,
} from '@nestjs/swagger'
import { UsuarioService } from '../../application/usuario.service.js'
import { CrearUsuarioDto } from './dto/crear-usuario.dto.js'
import {
    ActualizarParcialUsuarioDto,
    ActualizarUsuarioDto,
} from './dto/actualizar-usuario.dto.js'
import { RespuestaUsuarioDto } from './dto/respuesta-usuario.dto.js'
import {
    ERROR_400,
    ERROR_404,
    ERROR_409,
} from '../../../common/infrastructure/swagger/respuestas-error.js'
import { IdParamDto } from '../../../common/infrastructure/dto/id-param.dto.js'
import { PaginacionQueryDto } from '../../../common/infrastructure/dto/paginacion-query.dto.js'

@Controller('usuarios')
@SerializeOptions({ type: RespuestaUsuarioDto, excludeExtraneousValues: true })
export class UsuarioController {
    constructor(private usuarioService: UsuarioService) {}

    @Get()
    @ApiBadRequestResponse(ERROR_400)
    findAll(
        @Query() query: PaginacionQueryDto
    ): Promise<RespuestaUsuarioDto[]> {
        return this.usuarioService.findAll(query.page, query.limit)
    }

    @Get(':id')
    @ApiBadRequestResponse(ERROR_400)
    @ApiNotFoundResponse(ERROR_404)
    findOne(@Param() params: IdParamDto): Promise<RespuestaUsuarioDto> {
        return this.usuarioService.findOne(params.id)
    }

    @Post()
    @ApiBadRequestResponse(ERROR_400)
    @ApiConflictResponse(ERROR_409)
    @HttpCode(201)
    create(@Body() createUsuarioDto: CrearUsuarioDto): Promise<void> {
        return this.usuarioService.create(createUsuarioDto)
    }

    @Put(':id')
    @ApiBadRequestResponse(ERROR_400)
    @ApiNotFoundResponse(ERROR_404)
    @ApiConflictResponse(ERROR_409)
    @HttpCode(204)
    replace(
        @Param() params: IdParamDto,
        @Body() actualizarUsuarioDto: ActualizarUsuarioDto
    ): Promise<void> {
        return this.usuarioService.replace(params.id, actualizarUsuarioDto)
    }

    @Patch(':id')
    @ApiBadRequestResponse(ERROR_400)
    @ApiNotFoundResponse(ERROR_404)
    @ApiConflictResponse(ERROR_409)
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
    @ApiBadRequestResponse(ERROR_400)
    @ApiNotFoundResponse(ERROR_404)
    @ApiConflictResponse(ERROR_409)
    @HttpCode(204)
    remove(@Param() params: IdParamDto): Promise<void> {
        return this.usuarioService.remove(params.id)
    }
}
