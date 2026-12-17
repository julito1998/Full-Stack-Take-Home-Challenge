export enum CanalNotificacion {
    EMAIL = 'email',
    SMS = 'sms',
    PUSH = 'push',
}

/** Modelo de dominio de una notificación. No depende de TypeORM. */
export class Notificacion {
    readonly id: number
    readonly titulo: string
    readonly contenido: string
    readonly canal: CanalNotificacion
    readonly fechaCreacion: Date

    constructor(datos: Notificacion) {
        this.id = datos.id
        this.titulo = datos.titulo
        this.contenido = datos.contenido
        this.canal = datos.canal
        this.fechaCreacion = datos.fechaCreacion
    }

    // enviarNotificacion(){

    // }
}
