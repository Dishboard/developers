import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ExchangeRate } from '../../entities';

@Injectable()
export class ExchangeRateService {
    private readonly cnbApiUrl: string;
    private readonly CACHE_LIFETIME_MS = 5 * 60 * 1000; // 5 minutes

    constructor(
        @InjectRepository(ExchangeRate)
        private readonly exchangeRateRepository: Repository<ExchangeRate>,
        private readonly configService: ConfigService,
    ) {
        this.cnbApiUrl = this.configService.getOrThrow<string>('CNB_API_URL');
    }

    public getExchangeRates = async (): Promise<ExchangeRate[]> => {
        // Check if we have cached data that's still valid
        const cachedRates = await this.getCachedRates();
        if (cachedRates.length > 0) {
            return cachedRates;
        }

        const freshRates = await this.fetchFromCNB();
        
        // Clear old cache and save new data
        await this.exchangeRateRepository.clear();
        await this.exchangeRateRepository.save(freshRates);

        return freshRates;
    };

    private async getCachedRates(): Promise<ExchangeRate[]> {
        const cacheExpiryTime = new Date(Date.now() - this.CACHE_LIFETIME_MS);
        
        const cachedRates = await this.exchangeRateRepository
            .createQueryBuilder('rate')
            .where('rate.fetchedAt > :cacheExpiryTime', { cacheExpiryTime })
            .getMany();

        return cachedRates;
    }

    private async fetchFromCNB(): Promise<ExchangeRate[]> {
        try {
            const response = await fetch(this.cnbApiUrl);
            const text = await response.text();
            
            if (!response.ok) {
                throw new Error(`CNB API error: ${response.status} ${response.statusText}`);
            }

            return this.parseCNBResponse(text);
        } catch (error) {
            console.error('Error fetching exchange rates from CNB:', error);
            throw new Error('Failed to fetch exchange rates from Czech National Bank');
        }
    }

    private parseCNBResponse(text: string): ExchangeRate[] {
        try {
            const lines = text.split('\n');
            const rates: ExchangeRate[] = [];
            
            for (let i = 2; i < lines.length; i++) {
                const line = lines[i].trim();
                if (!line) continue;

                const parts = line.split('|');
                if (parts.length >= 5) {
                    const [country, currency, amount, code, rate] = parts;
                    
                    const exchangeRate = new ExchangeRate();
                    exchangeRate.country = country.trim();
                    exchangeRate.currency = currency.trim();
                    exchangeRate.amount = parseInt(amount.trim());
                    exchangeRate.code = code.trim();
                    exchangeRate.rate = parseFloat(rate.replace(',', '.'));
                    exchangeRate.fetchedAt = new Date();

                    rates.push(exchangeRate);
                }
            }

            return rates;
        } catch (error) {
            console.error('Error parsing CNB response:', error);
            throw new Error('Failed to parse exchange rates data from CNB');
        }
    }
}
