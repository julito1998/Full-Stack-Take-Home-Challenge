import type { DataSourceOptions } from 'typeorm'
import { config } from '../config.js'
import { UsuarioEntity } from '../usuario/usuario.entity.js'
import { NotificacionEntity } from '../notificacion/notificacion.entity.js'

// Configuración de conexión compartida por la app (TypeOrmModule) y por el
// CLI de migraciones (data-source.ts).
export const databaseConfig: DataSourceOptions = {
    type: 'postgres',
    host: config.postgres.host,
    port: config.postgres.port,
    username: config.postgres.user,
    password: config.postgres.password,
    database: config.postgres.database,
    entities: [UsuarioEntity, NotificacionEntity],
    synchronize: false,
}
