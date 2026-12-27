import { Notificacion } from "../../../notificacion/domain/models/notificacion.model.js" 

export class Usuario {
    readonly id: number
    readonly email: string
    readonly nombre: string
    readonly password: string
    readonly isActive: boolean
    readonly notificaciones?: Notificacion[]

    constructor(datos: Usuario) {
        this.id = datos.id
        this.email = datos.email
        this.nombre = datos.nombre
        this.password = datos.password
        this.isActive = datos.isActive
        this.notificaciones = datos.notificaciones
    }
}
