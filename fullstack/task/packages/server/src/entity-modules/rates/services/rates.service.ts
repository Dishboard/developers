import { Injectable } from '@nestjs/common';
import { Pagination } from '../../../common/Pagination';
import { GetRatesOptions } from '../dto';
import { RatesRepository } from '../repositories';
import { GetRatesResponse } from '../responses/rates.response';
import { Logger } from '../../../common/logger/Logger';

@Injectable()
export class RatesService {
    private readonly logger = new Logger(RatesService.name)

    constructor(
        private readonly ratesRepository: RatesRepository
    ) {}
    
    public async get(options: GetRatesOptions): Promise<GetRatesResponse> {
      this.logger.log('Getting the rates from the DB');

      await options.validate()
  
      const [count, items] = await Promise.all([
        this.ratesRepository.getCount(options),
        this.ratesRepository.get(options),
      ])
      const pastDate = new Date(items[0].updatedAtUtc ?? "")
      const currentDate = new Date();
      const timeDifferenceMs = currentDate.getTime() - pastDate.getTime();

      return new GetRatesResponse({
        items,
        pagination: Pagination.createFromCountSkipLimit({
          count,
          skip: options.skip ?? 0,
          limit: options.limit ?? 10,
          lastUpdateDate: items[0].updatedAtUtc 
        }),
      })
    }
}
