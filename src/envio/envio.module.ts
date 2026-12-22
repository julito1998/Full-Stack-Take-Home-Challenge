import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { EnvioController } from './infrastructure/http/envio.controller.js'
import { EnvioService } from './application/envio.service.js'
import { EnvioEntity } from './infrastructure/typeorm/envio.entity.js'
import { EnvioRepository } from './domain/envio.repository.abstract.js'
import { EnvioTypeOrmRepository } from './infrastructure/typeorm/envio.repository.js'

@Module({
    imports: [TypeOrmModule.forFeature([EnvioEntity])],
    providers: [
        EnvioService,
        { provide: EnvioRepository, useClass: EnvioTypeOrmRepository },
    ],
    controllers: [EnvioController],
    exports: [EnvioRepository],
})
export class EnvioModule {}
