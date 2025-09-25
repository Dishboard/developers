import { Query, Resolver } from '@nestjs/graphql';
import { ExchangeRateService } from './exchange-rate.service';
import { ExchangeRatesResponse } from './exchange-rate.type';

@Resolver()
export class ExchangeRateResolver {
    constructor(private readonly exchangeRateService: ExchangeRateService) {}

    @Query(() => ExchangeRatesResponse)
    async exchangeRates(): Promise<ExchangeRatesResponse> {
        return await this.exchangeRateService.getExchangeRates();
    }
}
