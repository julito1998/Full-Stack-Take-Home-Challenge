import { MigrationInterface, QueryRunner } from 'typeorm'

/**
 * El envío pasa a ser parte de una notificación (1 a N): id_notificacion y
 * canal se mueven a "envios" y desaparece "notificaciones_canal_envio".
 * Los envíos sin notificación se borran (down no los recupera).
 */
export class MoverNotificacionYCanalAEnvios1798050000004 implements MigrationInterface {
    name = 'MoverNotificacionYCanalAEnvios1798050000004'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TYPE "public"."notificaciones_canal_envio_canal_enum" RENAME TO "envios_canal_enum"`
        )
        await queryRunner.query(
            `ALTER TABLE "envios" ADD "id_notificacion" integer, ADD "canal" "public"."envios_canal_enum"`
        )

        // Cada envío toma su primera asociación...
        await queryRunner.query(
            `UPDATE "envios" e
                SET "id_notificacion" = a."id_notificacion", "canal" = a."canal"
                FROM (
                    SELECT DISTINCT ON ("id_envio") "id_envio", "id_notificacion", "canal"
                    FROM "notificaciones_canal_envio"
                    ORDER BY "id_envio", "id"
                ) a
                WHERE e."id" = a."id_envio"`
        )
        // ...y por cada asociación adicional se guarda una copia del envío.
        await queryRunner.query(
            `INSERT INTO "envios" ("remitente", "mensaje", "destinatario", "estado", "numero", "fecha", "fecha_creacion", "id_notificacion", "canal")
                SELECT e."remitente", e."mensaje", e."destinatario", e."estado", e."numero", e."fecha", e."fecha_creacion", a."id_notificacion", a."canal"
                FROM "notificaciones_canal_envio" a
                JOIN "envios" e ON e."id" = a."id_envio"
                WHERE a."id" <> (
                    SELECT MIN(b."id") FROM "notificaciones_canal_envio" b
                    WHERE b."id_envio" = a."id_envio"
                )
                ORDER BY a."id"`
        )

        await queryRunner.query(`DROP TABLE "notificaciones_canal_envio"`)
        await queryRunner.query(
            `DELETE FROM "envios" WHERE "id_notificacion" IS NULL`
        )
        await queryRunner.query(
            `ALTER TABLE "envios" ALTER COLUMN "id_notificacion" SET NOT NULL, ALTER COLUMN "canal" SET NOT NULL`
        )
        await queryRunner.query(
            `ALTER TABLE "envios" ADD CONSTRAINT "fk_envios_id_notificacion" FOREIGN KEY ("id_notificacion") REFERENCES "notificaciones"("id") ON DELETE CASCADE ON UPDATE NO ACTION`
        )
        await queryRunner.query(
            `CREATE INDEX "idx_envios_id_notificacion" ON "envios" ("id_notificacion")`
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TYPE "public"."envios_canal_enum" RENAME TO "notificaciones_canal_envio_canal_enum"`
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
            `INSERT INTO "notificaciones_canal_envio" ("canal", "id_notificacion", "id_envio")
                SELECT "canal", "id_notificacion", "id" FROM "envios" ORDER BY "id"`
        )
        await queryRunner.query(
            `ALTER TABLE "notificaciones_canal_envio" ADD CONSTRAINT "fk_notificaciones_canal_envio_id_notificacion" FOREIGN KEY ("id_notificacion") REFERENCES "notificaciones"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`
        )
        await queryRunner.query(
            `ALTER TABLE "notificaciones_canal_envio" ADD CONSTRAINT "fk_notificaciones_canal_envio_id_envio" FOREIGN KEY ("id_envio") REFERENCES "envios"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`
        )
        await queryRunner.query(
            `DROP INDEX "public"."idx_envios_id_notificacion"`
        )
        await queryRunner.query(
            `ALTER TABLE "envios" DROP CONSTRAINT "fk_envios_id_notificacion"`
        )
        await queryRunner.query(
            `ALTER TABLE "envios" DROP COLUMN "canal", DROP COLUMN "id_notificacion"`
        )
    }
}
