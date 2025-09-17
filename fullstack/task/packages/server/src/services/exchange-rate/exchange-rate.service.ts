import { Injectable, Logger } from '@nestjs/common';
import { ExchangeRate, CacheMetadata } from '../../entities';
import { CurrencyFetchService } from '../currency-fetch/currency-fetch.service';

@Injectable()
export class ExchangeRateService {

    constructor(
        private readonly currencyFetchService: CurrencyFetchService,
    ) {}

    public async getExchangeRates(): Promise<ExchangeRate[]> {
        return await this.currencyFetchService.getCachedExchangeRates();
    }
}
