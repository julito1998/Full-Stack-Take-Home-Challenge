import { ApiProperty } from "@nestjs/swagger";

export class CrearNotificacionDto {
    @ApiProperty()
    titulo: string

    @ApiProperty()
    contenido: string

    @ApiProperty({ enum: ['EMAIL', 'SMS', 'PUSH'] })
    canal: 'EMAIL' | 'SMS' | 'PUSH'

    @ApiProperty({ type: Number, minimum: 1})
    usuarioId: number

    @ApiProperty({ type: () => Date, required: false })
    fechaCreacion?: Date
}