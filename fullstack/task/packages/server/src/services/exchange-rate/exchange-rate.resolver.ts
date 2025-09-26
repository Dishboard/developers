import { Field, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Example, ExchangeRate } from 'src/entities';
import { ExchangeRateService } from './exchange-rate.service';

@ObjectType()
export class ExchangeRatesResponse {
    @Field(() => [ExchangeRate])
    rates!: ExchangeRate[];
    @Field(() => Date)
    lastCachedAt!: Date;
}
@Resolver()
export class ExchangeRateResolver {
    constructor(private readonly exchangeRateService: ExchangeRateService) {}

    // TODO: Implement a GraphQL Query that returns the exchange rates
    @Query(() => ExchangeRatesResponse)
    async exchangeRates(): Promise<{ rates: ExchangeRate[]; lastCachedAt: Date }> {
        return this.exchangeRateService.getExchangeRates();
    }
}
