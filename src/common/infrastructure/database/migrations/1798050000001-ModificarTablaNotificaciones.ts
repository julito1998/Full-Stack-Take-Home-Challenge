import { MigrationInterface, QueryRunner } from 'typeorm'

export class ModificarTablaNotificaciones1798050000001 implements MigrationInterface {
    name = 'ModificarTablaNotificaciones1798050000001'

    public async up(queryRunner: QueryRunner): Promise<void> {
        // usuarioId (nullable, ON DELETE CASCADE) -> creado_por_id_usuario (NOT NULL, ON DELETE RESTRICT)
        await queryRunner.query(
            `ALTER TABLE "notificaciones" DROP CONSTRAINT "FK_125b6cc2388b61c1b00c633c673"`
        )
        await queryRunner.query(
            `ALTER TABLE "notificaciones" RENAME COLUMN "usuarioId" TO "creado_por_id_usuario"`
        )
        await queryRunner.query(
            `ALTER TABLE "notificaciones" ALTER COLUMN "creado_por_id_usuario" SET NOT NULL`
        )
        await queryRunner.query(
            `ALTER TABLE "notificaciones" ADD CONSTRAINT "fk_notificaciones_creado_por_id_usuario" FOREIGN KEY ("creado_por_id_usuario") REFERENCES "usuarios"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`
        )

        await queryRunner.query(
            `ALTER TABLE "notificaciones" ALTER COLUMN "contenido" TYPE text`
        )

        // El canal pasa a vivir en notificaciones_canal_envio
        await queryRunner.query(
            `ALTER TABLE "notificaciones" DROP COLUMN "canal"`
        )
        await queryRunner.query(
            `DROP TYPE "public"."notificaciones_canal_enum"`
        )

        await queryRunner.query(
            `ALTER TABLE "notificaciones" RENAME CONSTRAINT "PK_a9d32a419ff58b53a38b5ef85d4" TO "pk_notificaciones"`
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TABLE "notificaciones" RENAME CONSTRAINT "pk_notificaciones" TO "PK_a9d32a419ff58b53a38b5ef85d4"`
        )

        // Los canales originales se pierden al subir: las filas existentes quedan en 'email'.
        await queryRunner.query(
            `CREATE TYPE "public"."notificaciones_canal_enum" AS ENUM('email', 'sms', 'push')`
        )
        await queryRunner.query(
            `ALTER TABLE "notificaciones" ADD "canal" "public"."notificaciones_canal_enum" NOT NULL DEFAULT 'email'`
        )
        await queryRunner.query(
            `ALTER TABLE "notificaciones" ALTER COLUMN "canal" DROP DEFAULT`
        )

        await queryRunner.query(
            `ALTER TABLE "notificaciones" ALTER COLUMN "contenido" TYPE character varying(255)`
        )

        await queryRunner.query(
            `ALTER TABLE "notificaciones" DROP CONSTRAINT "fk_notificaciones_creado_por_id_usuario"`
        )
        await queryRunner.query(
            `ALTER TABLE "notificaciones" ALTER COLUMN "creado_por_id_usuario" DROP NOT NULL`
        )
        await queryRunner.query(
            `ALTER TABLE "notificaciones" RENAME COLUMN "creado_por_id_usuario" TO "usuarioId"`
        )
        await queryRunner.query(
            `ALTER TABLE "notificaciones" ADD CONSTRAINT "FK_125b6cc2388b61c1b00c633c673" FOREIGN KEY ("usuarioId") REFERENCES "usuarios"("id") ON DELETE CASCADE ON UPDATE NO ACTION`
        )
    }
}
