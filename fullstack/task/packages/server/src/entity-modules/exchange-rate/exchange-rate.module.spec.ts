import { join } from 'path';
import { Test, TestingModule } from '@nestjs/testing';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { HttpStatus, INestApplication } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { GraphQLModule } from '@nestjs/graphql';
import { TypeOrmModule } from '@nestjs/typeorm';

import { DataType, newDb } from 'pg-mem';
import * as request from 'supertest';
import { DataSource } from 'typeorm';
import { v4 } from 'uuid';

import { typeormConfig } from '../../config';
import { ExchangeRate } from '../../entities';
import { ExchangeRateModule } from './exchange-rate.module';
import { ExchangeRateService } from './exchange-rate.service';

describe('ExchangeRateModule', () => {
    let app: INestApplication;
    const dbExchangeRate = {
        amount: 1,
        country: 'Italy',
        createdAtUtc: new Date(),
        currency: 'euro',
        currencyCode: 'EUR',
        id: '2',
        rate: 24.1,
        version: 1,
    } as ExchangeRate;

    beforeAll(async () => {
        const db = newDb({
            autoCreateForeignKeyIndices: true,
        });

        // To implement custom function
        db.public.registerFunction({
            name: 'current_database',
            implementation: () => 'test',
        });

        db.public.registerFunction({
            name: 'version',
            implementation: () => 'exchange-rate',
        });

        db.registerExtension('uuid-ossp', (schema) => {
            schema.registerFunction({
                name: 'uuid_generate_v4',
                returns: DataType.uuid,
                implementation: v4,
                impure: true,
            });
        });

        const datasource = await db.adapters.createTypeormDataSource({
            type: 'postgres',
            entities: [join(process.cwd(), 'src', 'entities', '*.entity.{ts,js}')],
            autoLoadEntities: true,
        });

        await datasource.initialize();
        await datasource.synchronize();

        const module: TestingModule = await Test.createTestingModule({
            imports: [
                ConfigModule.forRoot({
                    isGlobal: true,
                }),
                TypeOrmModule.forRoot(typeormConfig),
                GraphQLModule.forRootAsync<ApolloDriverConfig>({
                    driver: ApolloDriver,
                    useFactory: () => ({
                        context: ({ req }) => ({ req }),
                        cache: 'bounded',
                        autoSchemaFile: join(process.cwd(), 'test/schema.gql'),
                        sortSchema: true,
                    }),
                }),
                ExchangeRateModule,
            ],
        })
            .overrideProvider(DataSource)
            .useValue(datasource)
            .overrideProvider(ExchangeRateService)
            .useValue({
                findAll: jest.fn().mockResolvedValue([dbExchangeRate]),
            })
            .compile();

        app = module.createNestApplication();

        await app.init();
    });

    afterAll(async () => {
        await app.close();
    });

    describe('getExchangeRates', () => {
        it('getExchangeRates', async () => {
            const gqlQuery = {
                query: `
                    query GetExchangeRates {
                        exchangeRates {
                            id
                            country
                            currency
                            currencyCode
                            amount
                            rate
                            createdAtUtc
                            version
                        }
                    }
                `,
            };

            await request(app.getHttpServer())
                .post('/graphql')
                .send(gqlQuery)
                .set('Content-Type', 'application/json')
                .expect(HttpStatus.OK)
                .expect(({ body: { data } }) => {
                    expect(data.exchangeRates).toMatchObject([
                        {
                            ...dbExchangeRate,
                            createdAtUtc: dbExchangeRate.createdAtUtc.toISOString(),
                        },
                    ]);
                });
        });
    });
});
