import { config } from 'dotenv';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DeleteResult, MoreThan } from 'typeorm';

import { ExchangeRate } from '../../entities';
import { CreateExchangeRateInputType } from './dto';
import { ExchangeRateRepository } from './exchange-rate.repository';

config();

@Injectable()
export class ExchangeRateService {
    constructor(
        @InjectRepository(ExchangeRate)
        private readonly exchangeRateRepository: ExchangeRateRepository
    ) {}

    public findAll = async (): Promise<ExchangeRate[]> => {
        const CACHE_TTL = Number(process.env.EXCHANGE_RATES_CACHE_TTL) || 5; // minutes
        return this.exchangeRateRepository.find({
            where: {
                createdAtUtc: MoreThan(new Date(new Date().getTime() - CACHE_TTL * 60 * 1000)),
            },
        });
    };

    public insertExchangeRates = async (
        data: CreateExchangeRateInputType[]
    ): Promise<ExchangeRate[]> => {
        return this.exchangeRateRepository.save(data);
    };

    public deleteAll = async (): Promise<DeleteResult> => {
        return this.exchangeRateRepository
            .createQueryBuilder('exchange-rate')
            .delete()
            .from(ExchangeRate)
            .execute();
    };
}
