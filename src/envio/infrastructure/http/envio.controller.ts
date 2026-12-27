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
import { EnvioService } from '../../application/envio.service.js'
import { CrearEnvioDto } from './dto/crear-envio.dto.js'
import {
    ActualizarEnvioDto,
    ActualizarParcialEnvioDto,
} from './dto/actualizar-envio.dto.js'
import { RespuestaEnvioDto } from './dto/respuesta-envio.dto.js'
import {
    ERROR_400,
    ERROR_404,
    ERROR_409,
} from '../../../common/infrastructure/swagger/respuestas-error.js'
import { IdParamDto } from '../../../common/infrastructure/dto/id-param.dto.js'
import { PaginacionQueryDto } from '../../../common/infrastructure/dto/paginacion-query.dto.js'

@Controller('envios')
@SerializeOptions({ type: RespuestaEnvioDto, excludeExtraneousValues: true })
export class EnvioController {
    constructor(private envioService: EnvioService) {}

    @Get()
    @ApiBadRequestResponse(ERROR_400)
    findAll(@Query() query: PaginacionQueryDto): Promise<RespuestaEnvioDto[]> {
        return this.envioService.findAll(query.page, query.limit)
    }

    @Get(':id')
    @ApiBadRequestResponse(ERROR_400)
    @ApiNotFoundResponse(ERROR_404)
    findOne(@Param() params: IdParamDto): Promise<RespuestaEnvioDto> {
        return this.envioService.findOne(params.id)
    }

    @Post()
    @ApiBadRequestResponse(ERROR_400)
    @HttpCode(201)
    create(@Body() crearEnvioDto: CrearEnvioDto): Promise<void> {
        return this.envioService.create(crearEnvioDto)
    }

    @Put(':id')
    @ApiBadRequestResponse(ERROR_400)
    @ApiNotFoundResponse(ERROR_404)
    @HttpCode(204)
    replace(
        @Param() params: IdParamDto,
        @Body() actualizarEnvioDto: ActualizarEnvioDto
    ): Promise<void> {
        return this.envioService.replace(params.id, actualizarEnvioDto)
    }

    @Patch(':id')
    @ApiBadRequestResponse(ERROR_400)
    @ApiNotFoundResponse(ERROR_404)
    @HttpCode(204)
    update(
        @Param() params: IdParamDto,
        @Body() actualizarParcialEnvioDto: ActualizarParcialEnvioDto
    ): Promise<void> {
        return this.envioService.update(params.id, actualizarParcialEnvioDto)
    }

    @Delete(':id')
    @ApiBadRequestResponse(ERROR_400)
    @ApiNotFoundResponse(ERROR_404)
    @ApiConflictResponse(ERROR_409)
    @HttpCode(204)
    remove(@Param() params: IdParamDto): Promise<void> {
        return this.envioService.remove(params.id)
    }
}
