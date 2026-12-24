import {
    ClassSerializerInterceptor,
    Module,
    ValidationPipe,
} from '@nestjs/common'
import { config } from './config.js'
import { APP_FILTER, APP_INTERCEPTOR, APP_PIPE } from '@nestjs/core'
import { ErrorInesperadoFilter } from './common/infrastructure/filters/error-inesperado.filter.js'
import { FormatoErrorFilter } from './common/infrastructure/filters/formato-error.filter.js'
import { QueryFailedFilter } from './common/infrastructure/filters/query-failed.filter.js'
import { ErrorDominioFilter } from './common/infrastructure/filters/error-dominio.filter.js'
import { DataSource } from 'typeorm'
import { TypeOrmModule } from '@nestjs/typeorm'
import { NotificacionModule } from './notificacion/notificacion.module.js'
import { UsuarioModule } from './usuario/usuario.module.js'
import { EnvioModule } from './envio/envio.module.js'
import { erroresDeValidacion } from './common/infrastructure/dto/errores-validacion.js'
import { databaseConfig } from './common/infrastructure/database/database.config.js'

@Module({
    imports: [
        TypeOrmModule.forRoot({
            ...databaseConfig,
            extra: {
                statement_timeout: config.postgres.statementTimeoutMs,
                connectionTimeoutMillis: config.postgres.connectTimeoutMs,
                max: config.postgres.poolSize,
            },
            logging: !config.isTest,
            autoLoadEntities: true,
        }),
        NotificacionModule,
        UsuarioModule,
        EnvioModule,
    ],

    // petición → middleware → interceptor → pipe → controller → servicio → interceptor (después) → respuesta
    providers: [
        // Nest recorre los filtros globales del último al primero y usa el primero cuyo @Catch coincida
        { provide: APP_FILTER, useClass: ErrorInesperadoFilter },
        { provide: APP_FILTER, useClass: FormatoErrorFilter },
        { provide: APP_FILTER, useClass: QueryFailedFilter },
        { provide: APP_FILTER, useClass: ErrorDominioFilter },
        {
            provide: APP_PIPE, //transforma las peticiones
            useValue: new ValidationPipe({
                whitelist: true,
                forbidNonWhitelisted: true,
                transform: true,
                exceptionFactory: erroresDeValidacion,
            }),
        },
        // Serializa las respuestas según el @SerializeOptions de cada controller.
        { provide: APP_INTERCEPTOR, useClass: ClassSerializerInterceptor },
    ],
})
export class AppModule {
    constructor(private dataSource: DataSource) {}
}
