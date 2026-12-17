import { Module } from '@nestjs/common'
import { UsuarioController } from './usuario.controller.js'
import { TypeOrmModule } from '@nestjs/typeorm'
import { UsuarioService } from './usuario.service.js'
import { UsuarioEntity } from './infrastructure/typeorm/usuario.entity.js'
import { UsuarioRepository } from './domain/usuario.repository.abstract.js'
import { UsuarioTypeOrmRepository } from './infrastructure/typeorm/usuario.repository.js'

@Module({
    imports: [TypeOrmModule.forFeature([UsuarioEntity])],
    providers: [
        UsuarioService,
        // El contrato es el token; la implementación con TypeORM se elige aquí.
        { provide: UsuarioRepository, useClass: UsuarioTypeOrmRepository },
    ],
    controllers: [UsuarioController],
})
export class UsuarioModule {}
