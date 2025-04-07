import { Injectable } from '@nestjs/common';
import axios from 'axios';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ExchangeRate } from '../../entities';

@Injectable()
export class ExchangeRateService {
    private readonly CACHE_LIFETIME = 5 * 60 * 1000;

    constructor(
        @InjectRepository(ExchangeRate)
        private readonly exchangeRateRepository: Repository<ExchangeRate>
    ) {}

    public async getExchangeRates(): Promise<ExchangeRate[]> {
        const now = new Date();

        const cachedRates = await this.exchangeRateRepository.find();

        if (cachedRates.length > 0 && !this.isCacheExpired(cachedRates[0], now)) {
            return cachedRates;
        }

        const freshRates = await this.fetchExchangeRatesFromBank();

        await this.exchangeRateRepository.clear();
        await this.exchangeRateRepository.save(freshRates);

        return freshRates;
    }

    private async fetchExchangeRatesFromBank(): Promise<ExchangeRate[]> {
        const response = await axios.get(
            'https://www.cnb.cz/en/financial_markets/foreign_exchange_market/exchange_rate_fixing/daily.txt'
        );

        const data = response.data.split('\n').slice(2);

        return data
            .filter((line: string) => !!line.trim())
            .map((line: string) => {
                const [country, currency, amount, code, rate] = line.split('|');

                return {
                    country,
                    currency,
                    code,
                    rate: parseFloat(rate.replace(',', '.')) / parseInt(amount, 10),
                    cacheTimestamp: new Date(),
                } as ExchangeRate;
            });
    }

    private isCacheExpired(cache: ExchangeRate, now: Date): boolean {
        const cacheAge = now.getTime() - new Date(cache.cacheTimestamp).getTime();
        return cacheAge > this.CACHE_LIFETIME;
    }
}
