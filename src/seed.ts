// Precarga datos de ejemplo para desarrollo: `npm run seed`.
//
// Usa los mismos casos de uso que la API, así las contraseñas quedan hasheadas
// y los envíos pasan por las validaciones de cada canal.
// Se puede correr varias veces: los usuarios que ya existen se saltean.
import 'reflect-metadata'
import { Logger } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'
import { DataSource } from 'typeorm'
import { config } from './config.js'
import { AppModule } from './app.module.js'
import { UsuarioService } from './usuario/application/usuario.service.js'
import { UsuarioRepository } from './usuario/domain/puertos/usuario.repository.abstract.js'
import { NotificacionService } from './notificacion/application/notificacion.service.js'
import type { NuevoEnvioNotificacion } from './notificacion/application/notificacion.service.js'
import { NotificacionEntity } from './notificacion/infrastructure/typeorm/notificacion.entity.js'
import { CanalEnvio } from './envio/domain/enums/canal-envio.enum.js'

/** La misma para todos los usuarios de ejemplo. Solo sirve en desarrollo. */
const PASSWORD = 'password123'

interface NotificacionEjemplo {
    titulo: string
    contenido: string
    envios: NuevoEnvioNotificacion[]
}

interface UsuarioEjemplo {
    email: string
    nombre: string
    notificaciones: NotificacionEjemplo[]
}

// Los emails van en minúsculas, como los guarda la API. El orden importa: una
// notificación interna necesita que su destinatario ya exista.
const USUARIOS: UsuarioEjemplo[] = [
    {
        email: 'ana@example.com',
        nombre: 'Ana Gómez',
        notificaciones: [
            {
                titulo: 'Bienvenida',
                contenido: 'Tu cuenta ya está lista para usar.',
                envios: [
                    {
                        canal: CanalEnvio.EMAIL,
                        destinatario: 'bruno@example.com',
                    },
                    {
                        canal: CanalEnvio.SMS,
                        destinatario: 'Bruno Díaz',
                        numero: '+5491155550001',
                    },
                ],
            },
            {
                titulo: 'Mantenimiento programado',
                contenido: 'El sábado la plataforma no va a estar disponible.',
                envios: [],
            },
        ],
    },
    {
        email: 'bruno@example.com',
        nombre: 'Bruno Díaz',
        notificaciones: [
            {
                titulo: 'Reunión de equipo',
                contenido: 'Nos vemos el lunes a las 10.',
                envios: [
                    {
                        canal: CanalEnvio.NOTIFICACION_INTERNA,
                        destinatario: 'ana@example.com',
                    },
                ],
            },
        ],
    },
    {
        email: 'carla@example.com',
        nombre: 'Carla Ruiz',
        notificaciones: [],
    },
]

async function seed() {
    if (config.isProduction) {
        throw new Error('El seed es solo para desarrollo, es necesario cambiar el valor de NODE_ENV=production por NODE_ENV=development')
    }

    const logger = new Logger('Seed')
    const app = await NestFactory.createApplicationContext(AppModule, {
        // Sin esto, un fallo al arrancar corta el proceso sin mostrar el error.
        abortOnError: false,
    })

    try {
        const usuarioService = app.get(UsuarioService, { strict: false })
        const usuarios = app.get(UsuarioRepository, { strict: false })
        const notificacionService = app.get(NotificacionService, {
            strict: false,
        })
        const notificaciones = app
            .get(DataSource)
            .getRepository(NotificacionEntity)

        for (const ejemplo of USUARIOS) {
            const { email, nombre } = ejemplo
            if (await usuarios.findByEmail(email)) {
                logger.log(`${email} ya existe: se saltea`)
                continue
            }
            const usuario = await usuarioService.create({
                email,
                nombre,
                password: PASSWORD,
            })

            for (const {
                titulo,
                contenido,
                envios,
            } of ejemplo.notificaciones) {
                await notificacionService.create({
                    titulo,
                    contenido,
                    creadoPorIdUsuario: usuario.id,
                })
                // create no devuelve el id: se busca la recién creada.
                const { id } = await notificaciones.findOneByOrFail({
                    titulo,
                    creadoPor: { id: usuario.id },
                })
                for (const envio of envios) {
                    await notificacionService.crearEnvio(id, envio)
                }
            }
            logger.log(`${email} creado`)
        }
    } finally {
        await app.close()
    }
}

await seed()
