import { Module } from '@nestjs/common';
import { FetchRateService } from './fetch-rate.service';

@Module({
    providers: [FetchRateService],
    exports: [FetchRateService],
})
export class FetchRateModule {}
