import { Controller, Get, Param, Query, SerializeOptions } from '@nestjs/common'
import { ApiBadRequestResponse, ApiNotFoundResponse } from '@nestjs/swagger'
import { EnvioService } from '../../application/envio.service.js'
import { RespuestaEnvioDto } from './dto/respuesta-envio.dto.js'
import {
    ERROR_400,
    ERROR_404,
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
}
