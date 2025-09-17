import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CurrencyFetchService } from './currency-fetch.service';
import { ExchangeRate, CacheMetadata } from '../../entities';

@Module({
    imports: [TypeOrmModule.forFeature([ExchangeRate, CacheMetadata])],
    providers: [CurrencyFetchService],
    exports: [CurrencyFetchService],
})
export class CurrencyFetchModule {}
