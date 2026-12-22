export enum EstadoEnvio{
    VALIDADO = 'validado',
    REGISTRADO = 'registrado',
    ENVIADO = 'enviado'
}

export interface EnvioInterface{
    remitetente:string;
    destinatario:string;
    contenido: string;
    estado: EstadoEnvio;
    validar():void;
    registrar():void;
    enviar():void;
}