import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateCacheMetadataTable1758102061344 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE cache_metadata (
                "cacheKey" VARCHAR(50) PRIMARY KEY,
                "lastFetchedAt" TIMESTAMPTZ NOT NULL
            )
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE IF EXISTS cache_metadata`);
    }
}
