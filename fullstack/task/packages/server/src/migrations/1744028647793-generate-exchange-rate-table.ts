import { MigrationInterface, QueryRunner } from 'typeorm';

export class createExchangeRatesTable1743798446342 implements MigrationInterface {
    name = 'generateExchangeRateTable1744028647793';

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE "exchange_rate" (
                "id" SERIAL NOT NULL,
                "country" character varying NOT NULL,
                "currency" character varying NOT NULL,
                "code" character varying(3) NOT NULL,
                "rate" double precision NOT NULL,
                "cacheTimestamp" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "PK_exchange_rate" PRIMARY KEY ("id")
            )
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "exchange_rate"`);
    }
}
