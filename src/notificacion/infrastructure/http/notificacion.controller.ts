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
    ApiBadGatewayResponse,
    ApiBadRequestResponse,
    ApiConflictResponse,
    ApiNotFoundResponse,
} from '@nestjs/swagger'
import { NotificacionService } from '../../application/notificacion.service.js'
import { CrearNotificacionDto } from './dto/crear-notificacion.dto.js'
import {
    ActualizarNotificacionDto,
    ActualizarParcialNotificacionDto,
} from './dto/actualizar-notificacion.dto.js'
import { RespuestaNotificacionesDto } from './dto/respuesta-notificaciones.dto.js'
import { RespuestaNotificacionEnvioDto } from './dto/respuesta-notificacion-envio.dto.js'
import { CrearEnvioNotificacionDto } from './dto/crear-envio-notificacion.dto.js'
import { AsociacionEnvioParamDto } from './dto/asociacion-envio-param.dto.js'
import {
    ERROR_400,
    ERROR_404,
    ERROR_409,
    ERROR_502,
} from '../../../common/infrastructure/swagger/respuestas-error.js'
import { IdParamDto } from '../../../common/infrastructure/dto/id-param.dto.js'
import { PaginacionQueryDto } from '../../../common/infrastructure/dto/paginacion-query.dto.js'

@Controller('notificaciones')
@SerializeOptions({
    type: RespuestaNotificacionesDto,
    excludeExtraneousValues: true,
})
export class NotificacionController {
    constructor(private notificacionService: NotificacionService) {}

    @Get()
    @ApiBadRequestResponse(ERROR_400)
    findAll(
        @Query() query: PaginacionQueryDto
    ): Promise<RespuestaNotificacionesDto[]> {
        return this.notificacionService.findAll(query.page, query.limit)
    }

    @Get(':id')
    @ApiBadRequestResponse(ERROR_400)
    @ApiNotFoundResponse(ERROR_404)
    findOne(@Param() params: IdParamDto): Promise<RespuestaNotificacionesDto> {
        return this.notificacionService.findOne(params.id)
    }

    @Post()
    @ApiBadRequestResponse(ERROR_400)
    @ApiNotFoundResponse(ERROR_404)
    @HttpCode(201)
    create(@Body() crearNotificacionDto: CrearNotificacionDto): Promise<void> {
        return this.notificacionService.create(crearNotificacionDto)
    }

    @Put(':id')
    @ApiBadRequestResponse(ERROR_400)
    @ApiNotFoundResponse(ERROR_404)
    @HttpCode(204)
    replace(
        @Param() params: IdParamDto,
        @Body() actualizarNotificacionDto: ActualizarNotificacionDto
    ): Promise<void> {
        return this.notificacionService.replace(
            params.id,
            actualizarNotificacionDto
        )
    }

    @Patch(':id')
    @ApiBadRequestResponse(ERROR_400)
    @ApiNotFoundResponse(ERROR_404)
    @HttpCode(204)
    update(
        @Param() params: IdParamDto,
        @Body()
        actualizarParcialNotificacionDto: ActualizarParcialNotificacionDto
    ): Promise<void> {
        return this.notificacionService.update(
            params.id,
            actualizarParcialNotificacionDto
        )
    }

    @Delete(':id')
    @ApiBadRequestResponse(ERROR_400)
    @ApiNotFoundResponse(ERROR_404)
    @ApiConflictResponse(ERROR_409)
    @HttpCode(204)
    remove(@Param() params: IdParamDto): Promise<void> {
        return this.notificacionService.remove(params.id)
    }

    @Get(':id/envios')
    @SerializeOptions({
        type: RespuestaNotificacionEnvioDto,
        excludeExtraneousValues: true,
    })
    @ApiBadRequestResponse(ERROR_400)
    @ApiNotFoundResponse(ERROR_404)
    findEnvios(
        @Param() params: IdParamDto
    ): Promise<RespuestaNotificacionEnvioDto[]> {
        return this.notificacionService.findEnvios(params.id)
    }

    /** Crea el envío a partir de la notificación y lo ejecuta por el canal elegido. */
    @Post(':id/envios')
    @ApiBadRequestResponse(ERROR_400)
    @ApiNotFoundResponse(ERROR_404)
    @ApiBadGatewayResponse(ERROR_502)
    @HttpCode(201)
    crearEnvio(
        @Param() params: IdParamDto,
        @Body() crearEnvioNotificacionDto: CrearEnvioNotificacionDto
    ): Promise<void> {
        return this.notificacionService.crearEnvio(
            params.id,
            crearEnvioNotificacionDto
        )
    }

    @Delete(':id/envios/:idAsociacion')
    @ApiBadRequestResponse(ERROR_400)
    @ApiNotFoundResponse(ERROR_404)
    @HttpCode(204)
    desasociarEnvio(@Param() params: AsociacionEnvioParamDto): Promise<void> {
        return this.notificacionService.desasociarEnvio(
            params.id,
            params.idAsociacion
        )
    }
}
