import {MigrationInterface, QueryRunner} from "typeorm";

export class AddDisplayBadgeCustomField1777925436428 implements MigrationInterface {

   public async up(queryRunner: QueryRunner): Promise<any> {
        await queryRunner.query(`ALTER TABLE "product" ADD "customFieldsDisplaybadge" character varying(255)`, undefined);
   }

   public async down(queryRunner: QueryRunner): Promise<any> {
        await queryRunner.query(`ALTER TABLE "product" DROP COLUMN "customFieldsDisplaybadge"`, undefined);
   }

}
