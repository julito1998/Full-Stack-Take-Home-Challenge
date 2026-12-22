import { Module } from '@nestjs/common'
import { UsuarioController } from './infrastructure/http/usuario.controller.js'
import { TypeOrmModule } from '@nestjs/typeorm'
import { UsuarioService } from './application/usuario.service.js'
import { UsuarioEntity } from './infrastructure/typeorm/usuario.entity.js'
import { UsuarioRepository } from './domain/usuario.repository.abstract.js'
import { UsuarioTypeOrmRepository } from './infrastructure/typeorm/usuario.repository.js'

@Module({
    imports: [TypeOrmModule.forFeature([UsuarioEntity])],
    providers: [
        UsuarioService,
        { provide: UsuarioRepository, useClass: UsuarioTypeOrmRepository },
    ],
    controllers: [UsuarioController],
})
export class UsuarioModule {}
