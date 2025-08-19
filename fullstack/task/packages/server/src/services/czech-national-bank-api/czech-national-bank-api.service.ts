import { HttpException, Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { config } from 'dotenv';

import { ExchangeRate } from '../../entities';

config();

type CnbApiResponse = { rates: ExchangeRate[] };

@Injectable()
export class CzechNationalBankApiService {
    constructor(private httpService: HttpService) {}

    // Czech National Bank API details:
    //    https://api.cnb.cz/cnbapi/swagger-ui.html#/%2Fexrates/dailyUsingGET_1
    public getExchangeRates = async (): Promise<ExchangeRate[]> => {
        const { rates }: CnbApiResponse = await firstValueFrom(
            this.httpService
                .get(
                    process.env.CNB_DAILY_RATES_API_URL || 'https://api.cnb.cz/cnbapi/exrates/daily'
                )
                .pipe(map((res) => res.data))
                .pipe(
                    catchError((error) => {
                        return throwError(
                            () =>
                                new HttpException(error.response.description, error.response.status)
                        );
                    })
                )
        );

        return rates;
    };
}
