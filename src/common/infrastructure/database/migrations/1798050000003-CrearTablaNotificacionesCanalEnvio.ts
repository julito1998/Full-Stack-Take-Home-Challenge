import { MigrationInterface, QueryRunner } from 'typeorm'

export class CrearTablaNotificacionesCanalEnvio1798050000003 implements MigrationInterface {
    name = 'CrearTablaNotificacionesCanalEnvio1798050000003'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `CREATE TYPE "public"."notificaciones_canal_envio_canal_enum" AS ENUM('SMS', 'EMAIL', 'NOTIFICACION_INTERNA')`
        )
        await queryRunner.query(
            `CREATE TABLE "notificaciones_canal_envio" (
                "id" SERIAL NOT NULL,
                "canal" "public"."notificaciones_canal_envio_canal_enum" NOT NULL,
                "id_notificacion" integer NOT NULL,
                "id_envio" integer NOT NULL,
                CONSTRAINT "uq_notificaciones_canal_envio" UNIQUE ("id_notificacion", "id_envio", "canal"),
                CONSTRAINT "pk_notificaciones_canal_envio" PRIMARY KEY ("id")
            )`
        )
        await queryRunner.query(
            `ALTER TABLE "notificaciones_canal_envio" ADD CONSTRAINT "fk_notificaciones_canal_envio_id_notificacion" FOREIGN KEY ("id_notificacion") REFERENCES "notificaciones"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`
        )
        await queryRunner.query(
            `ALTER TABLE "notificaciones_canal_envio" ADD CONSTRAINT "fk_notificaciones_canal_envio_id_envio" FOREIGN KEY ("id_envio") REFERENCES "envios"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TABLE "notificaciones_canal_envio" DROP CONSTRAINT "fk_notificaciones_canal_envio_id_envio"`
        )
        await queryRunner.query(
            `ALTER TABLE "notificaciones_canal_envio" DROP CONSTRAINT "fk_notificaciones_canal_envio_id_notificacion"`
        )
        await queryRunner.query(`DROP TABLE "notificaciones_canal_envio"`)
        await queryRunner.query(
            `DROP TYPE "public"."notificaciones_canal_envio_canal_enum"`
        )
    }
}
