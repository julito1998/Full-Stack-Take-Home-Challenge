import { Module, ValidationPipe } from '@nestjs/common'
import { config } from './config.js'
import { APP_FILTER, APP_PIPE } from '@nestjs/core'
import { QueryFailedFilter } from './common/query-failed.filter.js'
import { RecursoNoEncontradoFilter } from './common/recurso-no-encontrado.filter.js'
import { RecursoDuplicadoFilter } from './common/recurso-duplicado.filter.js'
import { DataSource } from 'typeorm'
import { TypeOrmModule } from '@nestjs/typeorm'
import { NotificacionModule } from './notificacion/notificacion.module.js'
import { UsuarioModule } from './usuario/usuario.module.js'
import { databaseConfig } from './database/database.config.js'

@Module({
    imports: [
        TypeOrmModule.forRoot({
            ...databaseConfig,
            logging: !config.isTest,
            autoLoadEntities: true,
        }),
        NotificacionModule,
        UsuarioModule,
    ],
    providers: [
        { provide: APP_FILTER, useClass: QueryFailedFilter },
        { provide: APP_FILTER, useClass: RecursoNoEncontradoFilter },
        { provide: APP_FILTER, useClass: RecursoDuplicadoFilter },
        // Registrado aquí (y no en main.ts) para que también aplique en los tests.
        {
            provide: APP_PIPE,
            useValue: new ValidationPipe({
                whitelist: true,
                forbidNonWhitelisted: true,
                transform: true,
            }),
        },
    ],
})
export class AppModule {
    constructor(private dataSource: DataSource) {}
}
