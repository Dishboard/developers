import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';

import { CzechNationalBankApiService } from './czech-national-bank-api.service';
import { CzechNationalBankApiResolver } from './czech-national-bank-api.resolver';

@Module({
    imports: [
        HttpModule.register({
            timeout: 5000,
            maxRedirects: 5,
        }),
    ],
    providers: [CzechNationalBankApiResolver, CzechNationalBankApiService],
    exports: [CzechNationalBankApiResolver],
})
export class CzechNationalBankApiModule {}
