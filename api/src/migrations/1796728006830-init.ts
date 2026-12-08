import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1796728006830 implements MigrationInterface {
    name = 'Init1796728006830'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "guilds" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_e6cf236d98ddbb9b7174626cd08" UNIQUE ("name"), CONSTRAINT "PK_e7e7f2a51bd6d96a9ac2aa560f9" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "users" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "email" character varying NOT NULL, "pseudo" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3" UNIQUE ("email"), CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."guild_members_role_enum" AS ENUM('master', 'officer', 'member')`);
        await queryRunner.query(`CREATE TABLE "guild_members" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "role" "public"."guild_members_role_enum" NOT NULL DEFAULT 'member', "userId" uuid, "guildId" uuid, CONSTRAINT "UQ_a3ade9fe871320d90f7ce8112e3" UNIQUE ("userId", "guildId"), CONSTRAINT "PK_d8df14c1079fd625f782c4f933c" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "guild_members" ADD CONSTRAINT "FK_d37720f38fbfff3339f4f81e48f" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "guild_members" ADD CONSTRAINT "FK_2c6d1fa8790304f7488cd929596" FOREIGN KEY ("guildId") REFERENCES "guilds"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "guild_members" DROP CONSTRAINT "FK_2c6d1fa8790304f7488cd929596"`);
        await queryRunner.query(`ALTER TABLE "guild_members" DROP CONSTRAINT "FK_d37720f38fbfff3339f4f81e48f"`);
        await queryRunner.query(`DROP TABLE "guild_members"`);
        await queryRunner.query(`DROP TYPE "public"."guild_members_role_enum"`);
        await queryRunner.query(`DROP TABLE "users"`);
        await queryRunner.query(`DROP TABLE "guilds"`);
    }

}
