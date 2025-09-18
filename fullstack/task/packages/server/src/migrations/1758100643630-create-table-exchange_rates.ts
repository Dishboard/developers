import { MigrationInterface, QueryRunner } from "typeorm"

export class createTableExchangeRates1758100643630 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE "exchange_rates" 
            (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(), 
                "createdAtUtc" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), 
                "updatedAtUtc" TIMESTAMP WITH TIME ZONE DEFAULT now(), 
                "deleteDateUtc" TIMESTAMP WITH TIME ZONE, 
                "version" integer NOT NULL, 
                "country" character varying(255) NOT NULL, 
                "currency" character varying(255) NOT NULL, 
                "amount" numeric(10, 2) NOT NULL, 
                "currencyCode" character varying(255) NOT NULL, 
                "rate" numeric(10, 2) NOT NULL,
                CONSTRAINT "PK_876duygd68as6d8a6d8as768" PRIMARY KEY ("id")
            )`);

            await queryRunner.query(`
                CREATE UNIQUE INDEX "IDX_exchange_rates_currency_code" ON "exchange_rates" ("currencyCode")
            `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "IDX_exchange_rates_currency_code"`);
        await queryRunner.query(`DROP TABLE "exchange_rates"`);
    }

}
