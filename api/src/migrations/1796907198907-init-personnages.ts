import { MigrationInterface, QueryRunner } from "typeorm";

export class InitPersonnages1796907198907 implements MigrationInterface {
    name = 'InitPersonnages1796907198907'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "factions" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying NOT NULL, CONSTRAINT "UQ_fc85e9df109b8cc859ed76e1cd3" UNIQUE ("name"), CONSTRAINT "PK_f72b0b6ddf66927468c7f0f2cee" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "races" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying NOT NULL, CONSTRAINT "UQ_baf8f0045fa05ba1149aedee823" UNIQUE ("name"), CONSTRAINT "PK_ba7d19b382156bc33244426c597" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "classes" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying NOT NULL, CONSTRAINT "UQ_1f3940af28a76098f31004f03ca" UNIQUE ("name"), CONSTRAINT "PK_e207aa15404e9b2ce35910f9f7f" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "rule_sets" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying NOT NULL, CONSTRAINT "UQ_65a130e8620ce926bee0cd58853" UNIQUE ("name"), CONSTRAINT "PK_5fe503c220e68f5cd03bf887677" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "servers" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "region" character varying NOT NULL, "displayName" character varying NOT NULL, "ruleSetId" uuid, CONSTRAINT "UQ_3838d1eaee4c57e1f55712bba86" UNIQUE ("region", "ruleSetId"), CONSTRAINT "PK_c0947efd9f3db2dcc010164d20b" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "characters" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying NOT NULL, "level" integer NOT NULL DEFAULT '1', "userId" uuid, "factionId" uuid, "raceId" uuid, "wowClassId" uuid, "serverId" uuid, CONSTRAINT "UQ_ca675911a03e559427f78a09ea5" UNIQUE ("userId", "name", "serverId"), CONSTRAINT "PK_9d731e05758f26b9315dac5e378" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."professions_type_enum" AS ENUM('primary', 'secondary')`);
        await queryRunner.query(`CREATE TABLE "professions" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying NOT NULL, "type" "public"."professions_type_enum" NOT NULL, CONSTRAINT "UQ_b273de78f494fa9da6952ffa703" UNIQUE ("name"), CONSTRAINT "PK_9247c0d4b30fc6b796d59262058" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "character_professions" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "skillLevel" integer NOT NULL DEFAULT '1', "characterId" uuid, "professionId" uuid, CONSTRAINT "UQ_3f067444a513c8e5c40feb6bb53" UNIQUE ("characterId", "professionId"), CONSTRAINT "PK_bcb8eebec42894ba7ec8c6127b9" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "servers" ADD CONSTRAINT "FK_17653e4f7a6056b7b5fd02a8103" FOREIGN KEY ("ruleSetId") REFERENCES "rule_sets"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "characters" ADD CONSTRAINT "FK_7c1bf02092d401b55ecc243ef1f" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "characters" ADD CONSTRAINT "FK_5429c1c9a0a47af076e4ec2229f" FOREIGN KEY ("factionId") REFERENCES "factions"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "characters" ADD CONSTRAINT "FK_8f740d2f79d00636b1dfe76a747" FOREIGN KEY ("raceId") REFERENCES "races"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "characters" ADD CONSTRAINT "FK_46f21b3c9241cae893c3fd81c2a" FOREIGN KEY ("wowClassId") REFERENCES "classes"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "characters" ADD CONSTRAINT "FK_b9bbe0eafb3a76f57c35c824033" FOREIGN KEY ("serverId") REFERENCES "servers"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "character_professions" ADD CONSTRAINT "FK_841eeb14a550b236ea826ff9e03" FOREIGN KEY ("characterId") REFERENCES "characters"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "character_professions" ADD CONSTRAINT "FK_8dcff6b3836adf26ffbcabf102d" FOREIGN KEY ("professionId") REFERENCES "professions"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "character_professions" DROP CONSTRAINT "FK_8dcff6b3836adf26ffbcabf102d"`);
        await queryRunner.query(`ALTER TABLE "character_professions" DROP CONSTRAINT "FK_841eeb14a550b236ea826ff9e03"`);
        await queryRunner.query(`ALTER TABLE "characters" DROP CONSTRAINT "FK_b9bbe0eafb3a76f57c35c824033"`);
        await queryRunner.query(`ALTER TABLE "characters" DROP CONSTRAINT "FK_46f21b3c9241cae893c3fd81c2a"`);
        await queryRunner.query(`ALTER TABLE "characters" DROP CONSTRAINT "FK_8f740d2f79d00636b1dfe76a747"`);
        await queryRunner.query(`ALTER TABLE "characters" DROP CONSTRAINT "FK_5429c1c9a0a47af076e4ec2229f"`);
        await queryRunner.query(`ALTER TABLE "characters" DROP CONSTRAINT "FK_7c1bf02092d401b55ecc243ef1f"`);
        await queryRunner.query(`ALTER TABLE "servers" DROP CONSTRAINT "FK_17653e4f7a6056b7b5fd02a8103"`);
        await queryRunner.query(`DROP TABLE "character_professions"`);
        await queryRunner.query(`DROP TABLE "professions"`);
        await queryRunner.query(`DROP TYPE "public"."professions_type_enum"`);
        await queryRunner.query(`DROP TABLE "characters"`);
        await queryRunner.query(`DROP TABLE "servers"`);
        await queryRunner.query(`DROP TABLE "rule_sets"`);
        await queryRunner.query(`DROP TABLE "classes"`);
        await queryRunner.query(`DROP TABLE "races"`);
        await queryRunner.query(`DROP TABLE "factions"`);
    }

}
