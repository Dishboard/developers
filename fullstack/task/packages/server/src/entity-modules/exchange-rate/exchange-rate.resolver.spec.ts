import { DeleteResult } from 'typeorm';
import { Test, TestingModule } from '@nestjs/testing';

import { ExchangeRate } from '../../entities';
import { CzechNationalBankApiResolver } from '../../services/czech-national-bank-api/czech-national-bank-api.resolver';
import { ExchangeRateResolver } from './exchange-rate.resolver';
import { ExchangeRateService } from './exchange-rate.service';

describe('ExchangeRateResolver', () => {
    let resolver: ExchangeRateResolver;
    let exchangeRateService: jest.Mocked<ExchangeRateService>;
    let cnbApiResolver: jest.Mocked<CzechNationalBankApiResolver>;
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

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                ExchangeRateResolver,
                {
                    provide: ExchangeRateService,
                    useValue: {
                        findAll: jest.fn(),
                        deleteAll: jest.fn(),
                        insertExchangeRates: jest.fn(),
                    },
                },
                {
                    provide: CzechNationalBankApiResolver,
                    useValue: {
                        getExchangeRates: jest.fn(),
                    },
                },
            ],
        }).compile();

        resolver = module.get<ExchangeRateResolver>(ExchangeRateResolver);
        exchangeRateService = module.get(ExchangeRateService);
        cnbApiResolver = module.get(CzechNationalBankApiResolver);
    });

    afterEach(() => {
        jest.resetAllMocks();
    });

    describe('when DB exchange rates exists', () => {
        it('should return existing DB exchange rates', async () => {
            exchangeRateService.findAll.mockResolvedValue(mockedDbExchangeRates);

            const result = await resolver.exchangeRates();

            expect(exchangeRateService.findAll).toHaveBeenCalled();
            expect(result).toEqual(mockedDbExchangeRates);
            expect(exchangeRateService.deleteAll).not.toHaveBeenCalled();
            expect(cnbApiResolver.getExchangeRates).not.toHaveBeenCalled();
        });
    });

    describe('when DB exchange rates is blank', () => {
        it('should fetch and insert exchange rates if none are found', async () => {
            const apiRates = [
                {
                    amount: 1,
                    country: 'Italy',
                    createdAtUtc: new Date(),
                    currency: 'euro',
                    currencyCode: 'EUR',
                    id: '2',
                    rate: 24.1,
                    version: 1,
                },
            ];
            const savedRates = [
                {
                    amount: 1,
                    country: 'Italy',
                    createdAtUtc: new Date(),
                    currency: 'euro',
                    currencyCode: 'EUR',
                    id: '2',
                    rate: 24.1,
                    version: 1,
                } as ExchangeRate,
            ];

            exchangeRateService.findAll.mockResolvedValue([]);
            exchangeRateService.deleteAll.mockResolvedValue({ affected: 1 } as DeleteResult);
            cnbApiResolver.getExchangeRates.mockResolvedValue(apiRates);
            exchangeRateService.insertExchangeRates.mockResolvedValue(savedRates);

            const result = await resolver.exchangeRates();

            expect(exchangeRateService.findAll).toHaveBeenCalled();
            expect(exchangeRateService.deleteAll).toHaveBeenCalled();
            expect(cnbApiResolver.getExchangeRates).toHaveBeenCalled();
            expect(exchangeRateService.insertExchangeRates).toHaveBeenCalledWith(apiRates);
            expect(result).toEqual(savedRates);
        });
    });
});
