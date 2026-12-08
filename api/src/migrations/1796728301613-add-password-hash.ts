import { MigrationInterface, QueryRunner } from "typeorm";

export class AddPasswordHash1796728301613 implements MigrationInterface {
    name = 'AddPasswordHash1796728301613'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" ADD "passwordHash" character varying NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "passwordHash"`);
    }

}
