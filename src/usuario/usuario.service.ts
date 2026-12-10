import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UsuarioEntity } from './usuario.entity.js';
import { Repository } from 'typeorm';
import { CrearUsuarioDto } from './dto/crear-usuario.dto.js';

@Injectable()
export class UsuarioService {
    constructor(
        @InjectRepository(UsuarioEntity)
        private usuariosRepository: Repository<UsuarioEntity>
    ) {}

    findAll(): Promise<UsuarioEntity[]> {
        return this.usuariosRepository.find();
    }

    findOne(id: number): Promise<UsuarioEntity | null> {
        return this.usuariosRepository.findOneBy({ id });
    }

    async remove(id: number): Promise<void> {
        await this.usuariosRepository.delete(id);
    }

    async create(crearUsuarioDto: CrearUsuarioDto): Promise<void> {
        const { email, password } = crearUsuarioDto;
        try{
            await this.usuariosRepository.save({ email, password });
        }catch(error){
            throw new Error(`Error creating user:`, {
                cause: error
            });
        }
    }
}
