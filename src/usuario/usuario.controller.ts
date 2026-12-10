import { Body, Controller, Get, Post } from '@nestjs/common';
import { UsuarioService } from './usuario.service.js';
import { UsuarioEntity } from './usuario.entity.js';
import { CrearUsuarioDto } from './dto/crear-usuario.dto.js';

@Controller('usuario')
export class UsuarioController {
    constructor(private usuarioService: UsuarioService) {}

    @Get()
    async findAll(): Promise<UsuarioEntity[]> {
        return this.usuarioService.findAll();
    }

    @Post()
    async create(@Body() createUsuarioDto: CrearUsuarioDto) {
        try{
            this.usuarioService.create(createUsuarioDto);
        }catch(error){
            throw new Error(`Error creating user:`, {
                cause: error
            });
        }
    }
}
