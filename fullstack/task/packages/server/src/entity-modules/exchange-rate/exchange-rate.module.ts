import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ExchangeRate } from '../../entities';
import { CzechNationalBankApiModule } from '../../services/czech-national-bank-api/czech-national-bank-api.module';
import { ExchangeRateResolver } from './exchange-rate.resolver';
import { ExchangeRateService } from './exchange-rate.service';
import { ExchangeRateRepository } from './exchange-rate.repository';

@Module({
    imports: [TypeOrmModule.forFeature([ExchangeRate]), CzechNationalBankApiModule],
    providers: [ExchangeRateService, ExchangeRateResolver, ExchangeRateRepository],
    exports: [ExchangeRateResolver],
})
export class ExchangeRateModule {}
