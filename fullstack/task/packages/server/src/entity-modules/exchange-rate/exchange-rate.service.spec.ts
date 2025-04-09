import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { DeleteResult } from 'typeorm';
import { ExchangeRate } from '../../entities';
import { ExchangeRateService } from './exchange-rate.service';
import { ExchangeRateRepository } from './exchange-rate.repository';
import { CreateExchangeRateInputType } from './dto';

describe('ExchangeRateService', () => {
    let service: ExchangeRateService;
    let exchangeRateRepository: jest.Mocked<Partial<ExchangeRateRepository>>;
    const mockedDbExchangeRates: ExchangeRate[] = [
        {
            amount: 1,
            country: 'Austrálie',
            createdAtUtc: new Date(),
            currency: 'dolar',
            currencyCode: 'AUD',
            id: '1',
            rate: 13.822,
            version: 1,
        } as ExchangeRate,
    ];
    const insertData: CreateExchangeRateInputType[] = [
        {
            amount: 1,
            country: 'Italy',
            currency: 'euro',
            currencyCode: 'EUR',
            rate: 24.1,
        },
    ];
    const dbSavedDataMock = [
        {
            id: '1',
            createdAtUtc: new Date(),
            version: 1,
            ...insertData[0],
        } as ExchangeRate,
    ];
    const dbDeleteResultMock = { affected: 1 } as DeleteResult;

    beforeEach(async () => {
        exchangeRateRepository = {
            find: jest.fn().mockResolvedValue(mockedDbExchangeRates),
            save: jest.fn().mockResolvedValue(dbSavedDataMock),
            createQueryBuilder: jest.fn().mockReturnValue({
                delete: jest.fn().mockReturnThis(),
                from: jest.fn().mockReturnThis(),
                execute: jest.fn().mockResolvedValue(dbDeleteResultMock),
            }),
        };

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                ExchangeRateService,
                {
                    provide: getRepositoryToken(ExchangeRate),
                    useValue: exchangeRateRepository,
                },
            ],
        }).compile();

        service = module.get<ExchangeRateService>(ExchangeRateService);
    });

    describe('findAll', () => {
        it('should return recent exchange rates', async () => {
            const result = await service.findAll();
            expect(exchangeRateRepository.find).toHaveBeenCalledWith({
                where: {
                    createdAtUtc: expect.any(Object),
                },
            });
            expect(result).toEqual(mockedDbExchangeRates);
        });
    });

    describe('insertExchangeRates', () => {
        it('should save and return inserted exchange rates', async () => {
            const result = await service.insertExchangeRates(insertData);
            expect(exchangeRateRepository.save).toHaveBeenCalledWith(insertData);
            expect(result).toEqual(dbSavedDataMock);
        });
    });

    describe('deleteAll', () => {
        it('should delete all exchange rates', async () => {
            const result = await service.deleteAll();
            expect(exchangeRateRepository.createQueryBuilder).toHaveBeenCalledWith('exchange-rate');
            expect(result).toEqual(dbDeleteResultMock);
        });
    });
});
