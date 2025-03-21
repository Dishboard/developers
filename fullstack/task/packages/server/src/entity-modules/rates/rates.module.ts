import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Rate } from '../../entities';
import { RatesRepository } from './repositories';
import { RatesService } from './services';
import { RefreshRates } from './jobs/RefreshRates';
import { ExchangeRateModule } from '../../services/exchange-rate/exchange-rate.module';
import { RatesResolver } from './resolvers';


@Module({
    imports: [
        TypeOrmModule.forFeature([Rate]),

        ExchangeRateModule
    ],
    providers: [
        RatesService, 
        RatesResolver, 
        RatesRepository,
        RefreshRates
    ],
    exports: [

    ],
})  
export class RatesModule {}
