import { Injectable } from '@nestjs/common'
import { BaseJob } from '../../../common/BaseJob'
import { Rate } from '../../../entities'
import { RawExchangeRate } from '../../../services/exchange-rate/interfaces'
import { ExchangeRateService } from '../../../services/exchange-rate/services/echange-rate.service'
import { RatesRepository } from '../repositories'
import { Logger } from '../../../common/logger/Logger'

@Injectable()
export class RefreshRates extends BaseJob {
  private readonly logger = new Logger(RefreshRates.name)

  constructor(
    private readonly ratesRepository: RatesRepository,
    private readonly exchangeRateService: ExchangeRateService,
  ) {
    super()
  }

  public async execute(
   
  ): Promise<Rate[]> {
    this.logger.log('Refreshing rates...')
  
    const exchangeRates = await this.exchangeRateService.getRates();
    
    const rates = this.mapRates(exchangeRates);

    await this.ratesRepository.upsert(rates, ['code']);

    return rates
  }

  private mapRates(rates: RawExchangeRate[]): Rate[] {

    return rates.map(rate => (new Rate({
      country: rate.zeme,
      currency: rate.mena,
      code: rate.kod,
      amount: parseInt(rate.mnozstvi, 10),
      rate: parseFloat(rate.kurz.replace(',', '.')),
      updatedAtUtc: new Date(),
    })));
  }
}
