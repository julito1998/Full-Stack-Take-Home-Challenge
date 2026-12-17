import { Notificacion } from '../../notificacion/domain/notificacion.model.js'

/** Modelo de dominio de un usuario. No depende de TypeORM. */
export class Usuario {
    readonly id: number
    readonly email: string
    readonly password: string
    readonly isActive: boolean
    /** Solo está presente cuando se cargaron las notificaciones. */
    readonly notificaciones?: Notificacion[]

    constructor(datos: Usuario) {
        this.id = datos.id
        this.email = datos.email
        this.password = datos.password
        this.isActive = datos.isActive
        this.notificaciones = datos.notificaciones
    }
}
