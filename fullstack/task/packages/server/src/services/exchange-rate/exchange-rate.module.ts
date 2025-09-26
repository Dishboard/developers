import { Module } from '@nestjs/common';
import { ExchangeRateService } from './exchange-rate.service';
import { ExchangeRateResolver } from './exchange-rate.resolver';
import { ExchangeRateRepository } from './exchange-rate.repository';
import { ExchangeRate } from 'src/entities';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
    imports: [TypeOrmModule.forFeature([ExchangeRate])],
    providers: [ExchangeRateService, ExchangeRateResolver, ExchangeRateRepository],
    exports: [ExchangeRateService],
})
export class ExchangeRateModule {}
