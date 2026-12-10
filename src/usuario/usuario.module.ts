import { Module } from '@nestjs/common';
import { UsuarioController } from './usuario.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuarioService } from './usuario.service.js';
import { UsuarioEntity } from './usuario.entity.js';

@Module({
    imports: [TypeOrmModule.forFeature([UsuarioEntity])],
    providers: [UsuarioService],
    controllers: [UsuarioController],
})
export class UsuarioModule {}
