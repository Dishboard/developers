import { Module } from '@nestjs/common';
import { ExchangeRateService } from './services/echange-rate.service';
import { ConfigModule } from '@nestjs/config';
@Module({
    imports: [
        ConfigModule,
    ],
    providers: [ExchangeRateService],
    exports: [ExchangeRateService],
})  
export class ExchangeRateModule {}
