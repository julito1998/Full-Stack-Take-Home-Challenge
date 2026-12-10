import { Module } from '@nestjs/common'
import { DataSource } from 'typeorm'
import { TypeOrmModule } from '@nestjs/typeorm'
import { NotificacionModule } from './notificacion/notificacion.module.js';
import { UsuarioModule } from './usuario/usuario.module.js';
import { UsuarioEntity } from './usuario/usuario.entity.js';
import { NotificacionEntity } from './notificacion/notificacion.entity.js';
@Module({
    imports: [
        TypeOrmModule.forRoot({
            type: 'postgres',
            host: 'localhost',
            port: 5432,
            username: 'test',
            password: 'test',
            database: 'test',
            synchronize: true,
            logging: true,
            entities: [UsuarioEntity, NotificacionEntity],
            subscribers: [],
            migrations: [],
            autoLoadEntities: true,
        }),
        NotificacionModule,
        UsuarioModule,
    ],
})
export class AppModule {
    constructor(private dataSource: DataSource) {}
}