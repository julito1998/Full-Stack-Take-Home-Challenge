import { MigrationInterface, QueryRunner } from 'typeorm'

export class CrearTablaEnvios1798050000002 implements MigrationInterface {
    name = 'CrearTablaEnvios1798050000002'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `CREATE TYPE "public"."envios_estado_enum" AS ENUM('PENDIENTE', 'VALIDADO', 'REGISTRADO', 'ENVIADO')`
        )
        await queryRunner.query(
            `CREATE TABLE "envios" (
                "id" SERIAL NOT NULL,
                "remitente" character varying(150) NOT NULL,
                "mensaje" text NOT NULL,
                "destinatario" character varying(150) NOT NULL,
                "estado" "public"."envios_estado_enum" NOT NULL DEFAULT 'PENDIENTE',
                "numero" character varying(50),
                "fecha" TIMESTAMP,
                "fecha_creacion" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "pk_envios" PRIMARY KEY ("id")
            )`
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "envios"`)
        await queryRunner.query(`DROP TYPE "public"."envios_estado_enum"`)
    }
}
