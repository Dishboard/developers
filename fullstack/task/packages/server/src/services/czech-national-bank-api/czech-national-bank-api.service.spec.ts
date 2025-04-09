import { Test, TestingModule } from '@nestjs/testing';
import { HttpService } from '@nestjs/axios';
import { of, throwError } from 'rxjs';
import { HttpException } from '@nestjs/common';
import { CzechNationalBankApiService } from './czech-national-bank-api.service';

describe('CzechNationalBankApiService', () => {
    let service: CzechNationalBankApiService;
    let httpService: HttpService;

    beforeEach(async () => {
        const mockHttpService = {
            get: jest.fn(),
        };

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                CzechNationalBankApiService,
                {
                    provide: HttpService,
                    useValue: mockHttpService,
                },
            ],
        }).compile();

        service = module.get(CzechNationalBankApiService);
        httpService = module.get(HttpService);
    });

    it('should return exchange rates', async () => {
        const mockRates = [
            {
                country: 'USA',
                currency: 'Dollar',
                currencyCode: 'USD',
                amount: 1,
                rate: 23.5,
            },
        ];

        httpService.get = jest.fn().mockReturnValue(of({ data: { rates: mockRates } }));

        const result = await service.getExchangeRates();

        expect(httpService.get).toHaveBeenCalled();
        expect(result).toEqual(mockRates);
    });

    describe('when CNB API error', () => {
        it('should throw HttpException', async () => {
            const errorResponse = {
                response: {
                    description: 'Bad Request',
                    status: 400,
                },
            };

            httpService.get = jest.fn().mockReturnValue(throwError(() => errorResponse));

            await expect(service.getExchangeRates()).rejects.toThrow(HttpException);
            await expect(service.getExchangeRates()).rejects.toThrow('Bad Request');
        });
    });
});
