import { Injectable } from '@nestjs/common';
import { MoreThanOrEqual, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { ExchangeRate, FetchRateData } from '../../entities';
import { FetchRateService } from '../fetch-rate/fetch-rate.service';

@Injectable()
export class ExchangeRateService {
    constructor(
        @InjectRepository(ExchangeRate)
        private readonly exchangeRateRepository: Repository<ExchangeRate>,
        private readonly fetchRateService: FetchRateService
    ) {}

    public getExchangeRates = async (): Promise<ExchangeRate[]> => {
        const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);

        const cached = await this.exchangeRateRepository.find({
            where: { fetchedAt: MoreThanOrEqual(fiveMinutesAgo) },
        });

        if (cached.length > 0) return cached;

        const exchangeRates = await this.fetchRateService.fetchRatesFromCnb();

        const saved = await this.saveExchangesRates(exchangeRates);

        return saved;
    };

    public saveExchangesRates = async (exchangeRates: FetchRateData[]): Promise<ExchangeRate[]> => {
        try {
            return await this.exchangeRateRepository.manager.transaction(async (manager) => {
                await manager.clear(ExchangeRate);

                const saved = manager.create(
                    ExchangeRate,
                    exchangeRates.map((r) => ({ ...r, fetchedAt: new Date() }))
                ) as ExchangeRate[];

                return await manager.save(saved);
            });
        } catch (error) {
            throw new Error(`Failed to save exchange rates: ${error.message}`);
        }
    };
}
