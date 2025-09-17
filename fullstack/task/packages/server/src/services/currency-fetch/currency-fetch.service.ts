import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, QueryRunner } from 'typeorm';
import axios from 'axios';
import { ExchangeRate, CacheMetadata } from '../../entities';

interface CNBExchangeRateData {
    country: string;
    currency: string;
    amount: number;
    currencyCode: string;
    rate: number;
}

@Injectable()
export class CurrencyFetchService {
    private readonly logger = new Logger(CurrencyFetchService.name);
    private readonly CNB_URL = 'https://www.cnb.cz/en/financial-markets/foreign-exchange-market/central-bank-exchange-rate-fixing/central-bank-exchange-rate-fixing/daily.txt';
    private readonly CACHE_KEY = 'exchange_rates';
    private readonly CACHE_DURATION_MINUTES = 5;

    constructor(
        @InjectRepository(ExchangeRate)
        private readonly exchangeRateRepository: Repository<ExchangeRate>,
        @InjectRepository(CacheMetadata)
        private readonly cacheMetadataRepository: Repository<CacheMetadata>,
    ) {}

    public async isCacheValid(): Promise<boolean> {
        try {
            const cacheRecord = await this.cacheMetadataRepository.findOne({
                where: { cacheKey: this.CACHE_KEY }
            });

            if (!cacheRecord) {
                return false;
            }

            const cacheExpiry = new Date(cacheRecord.lastFetchedAt.getTime() + this.CACHE_DURATION_MINUTES * 60 * 1000);
            
            return new Date() < cacheExpiry;
        } catch (error) {
            this.logger.error('Error checking cache validity', error);
            return false;
        }
    }

    public async getCachedExchangeRates(): Promise<ExchangeRate[]> {
        try {
            const isCacheValid = await this.isCacheValid();
            if (!isCacheValid) {
                await this.fetchAndStoreExchangeRates();
            }

            const exchangeRates = await this.exchangeRateRepository.find({
                order: { currencyCode: 'ASC' }
            });

            return exchangeRates;
        } catch (error) {
            this.logger.error('Error fetching cached exchange rates', error);
            throw error;
        }
    }

    public async fetchAndStoreExchangeRates(): Promise<void> {
        try {
            const exchangeRates = await this.fetchFromCNB();
            await this.storeExchangeRates(exchangeRates);
        } catch (error) {
            this.logger.error('Failed to fetch and store exchange rates', error);
            throw error;
        }
    }

    private async fetchFromCNB(): Promise<CNBExchangeRateData[]> {
        try {
            const response = await axios.get(this.CNB_URL);
            
            if (response.status !== 200) {
                throw new Error(`CNB API returned ${response.status}: ${response.statusText}`);
            }

            return this.parseCNBData(response.data);
        } catch (error) {
            this.logger.error('Error fetching from CNB API', error);
            throw error;
        }
    }

    private parseCNBData(textData: string): CNBExchangeRateData[] {
        const lines = textData.trim().split('\n');
        const dataLines = lines.slice(2);
        
        const exchangeRates: CNBExchangeRateData[] = [];

        for (const line of dataLines) {
            if (line.trim()) {
                const parts = line.split('|');
                
                if (parts.length >= 5) {
                    exchangeRates.push({
                        country: parts[0].trim(),
                        currency: parts[1].trim(),
                        amount: parseInt(parts[2].trim()),
                        currencyCode: parts[3].trim(),
                        rate: parseFloat(parts[4].trim()),
                    });
                }
            }
        }

        return exchangeRates;
    }

    private async storeExchangeRates(exchangeRates: CNBExchangeRateData[]): Promise<void> {
        const queryRunner: QueryRunner = this.exchangeRateRepository.manager.connection.createQueryRunner();
        
        await queryRunner.connect();
        await queryRunner.startTransaction();

        try {
            const exchangeRateEntities = exchangeRates.map(rateData => ({
                country: rateData.country,
                currency: rateData.currency,
                amount: rateData.amount,
                currencyCode: rateData.currencyCode,
                rate: rateData.rate,
            }));

            await queryRunner.manager
                .createQueryBuilder()
                .insert()
                .into(ExchangeRate)
                .values(exchangeRateEntities)
                .orUpdate(['country', 'currency', 'amount', 'rate', 'updatedAtUtc'], ['currencyCode'])
                .execute();

            
            await queryRunner.manager
                .createQueryBuilder()
                .insert()
                .into(CacheMetadata)
                .values({
                    cacheKey: this.CACHE_KEY,
                    lastFetchedAt: new Date(),
                })
                .orUpdate(['last_fetched_at'], ['cache_key'])
                .execute();

            await queryRunner.commitTransaction();
        } catch (error) {
            await queryRunner.rollbackTransaction();
            this.logger.error('Error storing exchange rates, transaction rolled back', error);
            throw error;
        } finally {
            await queryRunner.release();
        }
    }
}
