import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { Interval } from '@nestjs/schedule';
import { Rate } from '../../../entities';
import { GetRatesFilters, GetRatesOptions } from '../dto';
import { RefreshRates } from '../jobs/RefreshRates';
import { GetRatesResponse } from '../responses';
import { RatesService } from '../services';
import { Logger } from '../../../common/logger/Logger';

@Resolver()
export class RatesResolver {
    constructor(
      private readonly ratesService: RatesService,
      private readonly refreshRates: RefreshRates,
    ) {}

    @Mutation(() => [Rate])
    @Interval(300000) //every 5 minutes
    async updateExchangeRates(): Promise<Array<Rate>> {
        return await this.refreshRates.execute();
    }

    @Query(() => GetRatesResponse)
    public async getRates(
      @Args('options') options: GetRatesOptions,
    ): Promise<GetRatesResponse> {
      options = new GetRatesOptions({
        ...options,
        filters: new GetRatesFilters(options.filters ?? {}),
      })
  
      return this.ratesService.get(options)
    }
}
