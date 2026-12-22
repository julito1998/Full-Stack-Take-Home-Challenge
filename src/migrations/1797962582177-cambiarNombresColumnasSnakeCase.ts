import { MigrationInterface, QueryRunner } from "typeorm";

export class CambiarNombresColumnasSnakeCase1797962582177 implements MigrationInterface {
    name = 'CambiarNombresColumnasSnakeCase1797962582177'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "notificaciones" RENAME COLUMN "fechaCreacion" TO "fecha_creacion"`);
        await queryRunner.query(`ALTER TABLE "usuarios" RENAME COLUMN "isActive" TO "is_active"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "usuarios" RENAME COLUMN "is_active" TO "isActive"`);
        await queryRunner.query(`ALTER TABLE "notificaciones" RENAME COLUMN "fecha_creacion" TO "fechaCreacion"`);
    }

}
