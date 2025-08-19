import { Test, TestingModule } from '@nestjs/testing';
import { ExchangeRate } from '../../entities';
import { CzechNationalBankApiResolver } from './czech-national-bank-api.resolver';
import { CzechNationalBankApiService } from './czech-national-bank-api.service';

describe('CzechNationalBankApiResolver', () => {
    let resolver: CzechNationalBankApiResolver;
    let service: CzechNationalBankApiService;

    const mockRates: ExchangeRate[] = [
        {
            id: '1',
            country: 'USA',
            currency: 'Dollar',
            currencyCode: 'USD',
            amount: 1,
            rate: 23.5,
            createdAtUtc: new Date(), // You can customize based on your entity definition
            version: 1,
        },
    ];

    const mockService = {
        getExchangeRates: jest.fn().mockResolvedValue(mockRates),
    };

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                CzechNationalBankApiResolver,
                {
                    provide: CzechNationalBankApiService,
                    useValue: mockService,
                },
            ],
        }).compile();

        resolver = module.get(CzechNationalBankApiResolver);
        service = module.get(CzechNationalBankApiService);
    });

    it('should call service and return exchange rates', async () => {
        const result = await resolver.getExchangeRates();

        expect(service.getExchangeRates).toHaveBeenCalled();
        expect(result).toEqual(mockRates);
    });
});
