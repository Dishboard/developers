import { Resolver } from '@nestjs/graphql';

import { ExchangeRate } from '../../entities';
import { CzechNationalBankApiService } from './czech-national-bank-api.service';

@Resolver()
export class CzechNationalBankApiResolver {
    constructor(private readonly exchangeRateService: CzechNationalBankApiService) {}

    async getExchangeRates(): Promise<ExchangeRate[]> {
        return this.exchangeRateService.getExchangeRates();
    }
}
