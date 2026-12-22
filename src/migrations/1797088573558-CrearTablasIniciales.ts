import { MigrationInterface, QueryRunner } from 'typeorm'

export class CrearTablasIniciales1797088573558 implements MigrationInterface {
    name = 'CrearTablasIniciales1797088573558'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `CREATE TYPE "public"."notificaciones_canal_enum" AS ENUM('email', 'sms', 'push')`
        )
        await queryRunner.query(
            `CREATE TABLE "notificaciones" ("id" SERIAL NOT NULL, 
                "titulo" character varying(100) NOT NULL, 
                "contenido" character varying(255) NOT NULL, 
                "canal" "public"."notificaciones_canal_enum" NOT NULL, 
                "fechaCreacion" TIMESTAMP NOT NULL DEFAULT now(), 
                "usuarioId" integer, 
                CONSTRAINT "PK_a9d32a419ff58b53a38b5ef85d4" PRIMARY KEY ("id")
            )`
        )
        await queryRunner.query(
            `CREATE TABLE "usuarios" ("id" SERIAL NOT NULL, 
                "email" character varying(150) NOT NULL, 
                "password" character varying(30) NOT NULL, 
                "isActive" boolean NOT NULL DEFAULT true, 
                CONSTRAINT "UQ_446adfc18b35418aac32ae0b7b5" UNIQUE ("email"), 
                CONSTRAINT "PK_d7281c63c176e152e4c531594a8" PRIMARY KEY ("id")
            )`
        )
        await queryRunner.query(
            `ALTER TABLE "notificaciones" ADD CONSTRAINT "FK_125b6cc2388b61c1b00c633c673" FOREIGN KEY ("usuarioId") REFERENCES "usuarios"("id") ON DELETE CASCADE ON UPDATE NO ACTION`
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TABLE "notificaciones" DROP CONSTRAINT "FK_125b6cc2388b61c1b00c633c673"`
        )
        await queryRunner.query(`DROP TABLE "usuarios"`)
        await queryRunner.query(`DROP TABLE "notificaciones"`)
        await queryRunner.query(
            `DROP TYPE "public"."notificaciones_canal_enum"`
        )
    }
}
