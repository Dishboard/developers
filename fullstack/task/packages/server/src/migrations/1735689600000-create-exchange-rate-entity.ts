import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class CreateExchangeRateEntity1735689600000 implements MigrationInterface {
    name = 'CreateExchangeRateEntity1735689600000';

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
                name: 'exchange_rate',
                columns: [
                    {
                        name: 'id',
                        type: 'uuid',
                        isPrimary: true,
                        generationStrategy: 'uuid',
                        default: 'uuid_generate_v4()',
                    },
                    {
                        name: 'createdAtUtc',
                        type: 'timestamptz',
                        default: 'CURRENT_TIMESTAMP',
                    },
                    {
                        name: 'updatedAtUtc',
                        type: 'timestamptz',
                        isNullable: true,
                    },
                    {
                        name: 'deleteDateUtc',
                        type: 'timestamptz',
                        isNullable: true,
                    },
                    {
                        name: 'version',
                        type: 'int',
                        default: 1,
                    },
                    {
                        name: 'country',
                        type: 'varchar',
                        length: '255',
                    },
                    {
                        name: 'currency',
                        type: 'varchar',
                        length: '255',
                    },
                    {
                        name: 'amount',
                        type: 'int',
                    },
                    {
                        name: 'code',
                        type: 'varchar',
                        length: '255',
                    },
                    {
                        name: 'rate',
                        type: 'decimal',
                        precision: 10,
                        scale: 4,
                    },
                    {
                        name: 'fetchedAt',
                        type: 'timestamp',
                    },
                ],
            }),
            true,
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable('exchange_rate');
    }
}
