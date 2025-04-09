import { Mutation, Query, Resolver } from '@nestjs/graphql';
import { DeleteResult } from 'typeorm';

import { ExchangeRate } from '../../entities';
import { CzechNationalBankApiResolver } from '../../services/czech-national-bank-api/czech-national-bank-api.resolver';
import { ExchangeRateService } from './exchange-rate.service';
import { CreateExchangeRateInputType } from './dto';

@Resolver()
export class ExchangeRateResolver {
    constructor(
        private readonly exchangeRateService: ExchangeRateService,
        private readonly czechNationalBankApiResolver: CzechNationalBankApiResolver
    ) {}

    @Query(() => [ExchangeRate], { nullable: true })
    public async exchangeRates(): Promise<ExchangeRate[]> {
        const exchangeRates = await this.exchangeRateService.findAll();
        if (exchangeRates.length > 0) return exchangeRates;

        await this.deleteExchangeRates();
        const apiExchangeRates = await this.czechNationalBankApiResolver.getExchangeRates();
        return this.insertExchangeRates(apiExchangeRates);
    }

    private async deleteExchangeRates(): Promise<DeleteResult> {
        return this.exchangeRateService.deleteAll();
    }

    @Mutation(() => [ExchangeRate])
    private async insertExchangeRates(
        data: CreateExchangeRateInputType[]
    ): Promise<ExchangeRate[]> {
        return this.exchangeRateService.insertExchangeRates(data);
    }
}
