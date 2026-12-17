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
import { NotificacionService } from './notificacion.service.js'
import { CrearNotificacionDto } from './dto/crear-notificacion.dto.js'
import {
    ActualizarNotificacionDto,
    ActualizarParcialNotificacionDto,
} from './dto/actualizar-notificacion.dto.js'
import { RespuestaNotificacionesDto } from './dto/respuesta-notificaciones.dto.js'
import { IdParamDto } from '../common/dto/id-param.dto.js'
import { PaginacionQueryDto } from '../common/dto/paginacion-query.dto.js'

// Los handlers devuelven el modelo de dominio; ClassSerializerInterceptor (global)
// lo convierte a RespuestaNotificacionesDto y descarta lo que no tenga @Expose().
@Controller('notificacion')
@SerializeOptions({
    type: RespuestaNotificacionesDto,
    excludeExtraneousValues: true,
})
export class NotificacionController {
    constructor(private notificacionService: NotificacionService) {}

    @Get()
    findAll(
        @Query() query: PaginacionQueryDto
    ): Promise<RespuestaNotificacionesDto[]> {
        return this.notificacionService.findAll(query.page, query.limit)
    }

    @Get(':id')
    findOne(
        @Param() params: IdParamDto
    ): Promise<RespuestaNotificacionesDto> {
        return this.notificacionService.findOne(params.id)
    }

    @Post()
    @HttpCode(201)
    create(@Body() crearNotificacionDto: CrearNotificacionDto): Promise<void> {
        return this.notificacionService.create(crearNotificacionDto)
    }

    @Put(':id')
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
    @HttpCode(204)
    remove(@Param() params: IdParamDto): Promise<void> {
        return this.notificacionService.remove(params.id)
    }
}
