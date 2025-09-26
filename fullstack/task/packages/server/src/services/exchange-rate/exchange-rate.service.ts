import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { ExchangeRate } from 'src/entities';
import { parseXmlToJson } from 'src/utils';
import { ExchangeRateRepository } from './exchange-rate.repository';

@Injectable()
export class ExchangeRateService {
    constructor(
        @InjectRepository(ExchangeRate)
        private readonly exchangeRateRepository: ExchangeRateRepository,
        private configService: ConfigService,
    ) {}

    private CACHE_LIFETIME_MS = 300000; // 5 minutes in miliseconds

    private async isCacheExpired() {
        const [latestRate] = await this.exchangeRateRepository.find({
            order: {
                createdAtUtc: 'DESC',
            },
            take:1
        });
        if (!latestRate) {
            return true;
        }
        const now = new Date();
        const isCacheExpired =
            now.getTime() - latestRate.createdAtUtc.getTime() > this.CACHE_LIFETIME_MS;
        return isCacheExpired;
    }

    private async cacheRates(): Promise<void> {
        const EXCHANGE_RATES_URL = this.configService.get('EXCHANGE_RATES_URL');
        const exchangeRates = await fetch(EXCHANGE_RATES_URL).then((res) => res.text());
        const exchangeRatesJson = await parseXmlToJson<{
            code: string;
            currency: string;
            country: string;
            amount: number;
            exchangeRate: number;
        }>(exchangeRates);

        await this.exchangeRateRepository.clear();
        await this.exchangeRateRepository.insert(exchangeRatesJson);
    }

    public getExchangeRates = async () => {
        const isCacheExpired = await this.isCacheExpired();
        if (isCacheExpired) {
            await this.cacheRates();
        }
        const rates = await this.exchangeRateRepository.find();
        const lastCachedAt = rates[0].createdAtUtc;
        return {
            rates,
            lastCachedAt,
        };
    };
}
