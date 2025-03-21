import { MigrationInterface, QueryRunner } from "typeorm"

export class CreateRatesTable1742285603208 implements MigrationInterface {

    /**
     * Raw MySQL equivalent:
     * ```sql
     * -- First ensure the uuid functions are available 
     * CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
     * 
     * -- Create the rates table
     * CREATE TABLE "rates" (
     *   "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
     *   "country" text NOT NULL,
     *   "currency" text NOT NULL,
     *   "code" text NOT NULL,
     *   "amount" int NOT NULL,
     *   "rate" float NOT NULL,
     *   "createdAtUtc" timestamp with time zone NOT NULL DEFAULT now(),
     *   "updatedAtUtc" timestamp with time zone,
     *   "deleteDateUtc" timestamp with time zone,
     *   "version" int NOT NULL DEFAULT 1,
     *   CONSTRAINT "UQ_rates_code" UNIQUE ("code")
     * );
     * ```
     */
    public async up(queryRunner: QueryRunner): Promise<void> {
        // Using raw SQL queries instead of the query builder
        await queryRunner.query(`
            -- First ensure the uuid functions are available 
            CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
            
            -- Create the rates table
            CREATE TABLE "rates" (
              "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
              "country" text NOT NULL,
              "currency" text NOT NULL,
              "code" text NOT NULL,
              "amount" int NOT NULL,
              "rate" float NOT NULL,
              "createdAtUtc" timestamp with time zone NOT NULL DEFAULT now(),
              "updatedAtUtc" timestamp with time zone,
              "deleteDateUtc" timestamp with time zone,
              "version" int NOT NULL DEFAULT 1,
              CONSTRAINT "UQ_rates_code" UNIQUE ("code")
            );
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "rates"`);
    }

}
