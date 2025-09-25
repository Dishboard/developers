import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import axios from 'axios';
import { ExchangeRate } from '../../entities/exchange-rate.entity';
import { ExchangeRatesResponse } from './exchange-rate.type';
@Injectable()
export class ExchangeRateService {
    private readonly CACHE_DURATION = 5 * 60 * 1000;
    private readonly CNB_API_URL =
        'https://www.cnb.cz/en/financial-markets/foreign-exchange-market/central-bank-exchange-rate-fixing/central-bank-exchange-rate-fixing/daily.txt';

    constructor(
        @InjectRepository(ExchangeRate)
        private exchangeRateRepository: Repository<ExchangeRate>
    ) {}

    async getExchangeRates(): Promise<ExchangeRatesResponse> {
        const latestCache = await this.getLatestCacheTime();

        if (!latestCache) {
            return await this.fetchAndCacheRates();
        }

        const now = new Date();
        const cacheAge = now.getTime() - latestCache.getTime();

        if (cacheAge < this.CACHE_DURATION) {
            const cachedRates = await this.getCachedRates();

            return {
                rates: cachedRates,
                lastUpdated: latestCache,
                isFromCache: true,
            };
        }

        return await this.fetchAndCacheRates();
    }

    private async getCachedRates(): Promise<ExchangeRate[]> {
        return await this.exchangeRateRepository.find({
            order: { createdAt: 'DESC' },
        });
    }

    private async getLatestCacheTime(): Promise<Date | null> {
        try {
            const latest = await this.exchangeRateRepository.find({
                order: { createdAt: 'DESC' },
                take: 1,
            });
            return latest[0].createdAt || null;
        } catch (error) {
            console.error('Error getting latest cache time:', error);
            return null;
        }
    }

    private async fetchAndCacheRates(): Promise<ExchangeRatesResponse> {
        try {
            const response = await axios.get(this.CNB_API_URL);
            const rates = this.parseCNBData(response.data);

            await this.exchangeRateRepository.clear();

            const savedRates = await this.exchangeRateRepository.save(rates);

            return {
                rates: savedRates,
                lastUpdated: new Date(),
                isFromCache: false,
            };
        } catch (error) {
            console.error('Error fetching exchange rates:', error);

            const cachedRates = await this.getCachedRates();
            const latestCache = await this.getLatestCacheTime();

            return {
                rates: cachedRates,
                lastUpdated: latestCache || new Date(),
                isFromCache: true,
            };
        }
    }

    private parseCNBData(data: string): Partial<ExchangeRate>[] {
        const lines = data.trim().split('\n');
        const rates: Partial<ExchangeRate>[] = [];

        for (let i = 2; i < lines.length; i++) {
            const line = lines[i].trim();
            if (!line) continue;

            const parts = line.split('|');
            if (parts.length >= 5) {
                const [country, currency, amount, currencyCode, rate] = parts;

                rates.push({
                    country: country.trim(),
                    currency: currency.trim(),
                    amount: parseInt(amount.trim()),
                    currencyCode: currencyCode.trim(),
                    rate: parseFloat(rate.trim().replace(',', '.')),
                });
            }
        }

        return rates;
    }
}
