import { Injectable } from '@nestjs/common';
import { CNBApiServiceClient } from '../cnb-api.service';
import { firstValueFrom } from 'rxjs';
import { CNBApiEndpoints } from './cnb-api.rates.constants';

@Injectable()
export class CNBRatesApi {
  constructor(private cnbApiServiceClient: CNBApiServiceClient) { }

  async getDailyExchangeRates(): Promise<unknown> {
    const response = await firstValueFrom(
      this.cnbApiServiceClient.get(CNBApiEndpoints.DAILY_EXCHANGE_RATES)
    );
    return response.data;
  }
}