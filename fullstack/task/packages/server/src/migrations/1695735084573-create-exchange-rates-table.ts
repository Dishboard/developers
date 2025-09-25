import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateExchangeRatesTable1695735084573 implements MigrationInterface {
    name = 'CreateExchangeRatesTable1695735084573';

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE IF NOT EXISTS "exchange_rates" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "currencyCode" character varying(3) NOT NULL,
                "country" character varying(100) NOT NULL,
                "currency" character varying(50) NOT NULL,
                "amount" integer NOT NULL,
                "rate" numeric(10,4) NOT NULL,
                "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
                CONSTRAINT "PK_exchange_rates_id" PRIMARY KEY ("id")
            )
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE IF EXISTS "exchange_rates"`);
    }
}
