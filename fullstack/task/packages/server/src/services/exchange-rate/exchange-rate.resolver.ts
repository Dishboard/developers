import { Query, Resolver } from '@nestjs/graphql';
import { ExchangeRateService } from './exchange-rate.service';
import { ExchangeRate } from '../../entities';

@Resolver(() => ExchangeRate)
export class ExchangeRateResolver {
    constructor(private readonly exchangeRateService: ExchangeRateService) {}

    @Query(() => [ExchangeRate], { name: 'exchangeRates' })
    async exchangeRates(): Promise<ExchangeRate[]> {
        const exchangeRates = await this.exchangeRateService.getExchangeRates();
        return exchangeRates;
    }
}
