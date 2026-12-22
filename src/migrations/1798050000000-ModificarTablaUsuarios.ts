import { MigrationInterface, QueryRunner } from 'typeorm'

export class ModificarTablaUsuarios1798050000000 implements MigrationInterface {
    name = 'ModificarTablaUsuarios1798050000000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TABLE "usuarios" ALTER COLUMN "email" TYPE character varying(255)`
        )
        await queryRunner.query(
            `ALTER TABLE "usuarios" ALTER COLUMN "password" TYPE character varying(50)`
        )
        await queryRunner.query(
            `ALTER TABLE "usuarios" ADD "nombre" character varying(100) NOT NULL DEFAULT ''`
        )
        await queryRunner.query(
            `ALTER TABLE "usuarios" RENAME CONSTRAINT "PK_d7281c63c176e152e4c531594a8" TO "pk_usuarios"`
        )
        await queryRunner.query(
            `ALTER TABLE "usuarios" RENAME CONSTRAINT "UQ_446adfc18b35418aac32ae0b7b5" TO "uq_usuarios_email"`
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TABLE "usuarios" RENAME CONSTRAINT "uq_usuarios_email" TO "UQ_446adfc18b35418aac32ae0b7b5"`
        )
        await queryRunner.query(
            `ALTER TABLE "usuarios" RENAME CONSTRAINT "pk_usuarios" TO "PK_d7281c63c176e152e4c531594a8"`
        )
        await queryRunner.query(`ALTER TABLE "usuarios" DROP COLUMN "nombre"`)
        await queryRunner.query(
            `ALTER TABLE "usuarios" ALTER COLUMN "password" TYPE character varying(30)`
        )
        await queryRunner.query(
            `ALTER TABLE "usuarios" ALTER COLUMN "email" TYPE character varying(150)`
        )
    }
}
