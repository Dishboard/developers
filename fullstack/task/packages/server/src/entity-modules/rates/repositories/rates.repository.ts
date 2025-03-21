import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Rate } from '../../../entities';
import { RatesOrderUtil } from './rates.orderUtil';
import { GetRatesOptions, GetRatesSort } from '../dto';
import { RatesBuildQueryUtil } from './rates.buildQueryUtil';


@Injectable()
export class RatesRepository extends Repository<Rate> {
  constructor(private dataSource: DataSource) {
    super(Rate, dataSource.createEntityManager());
  }

  public async get(options: GetRatesOptions): Promise<Array<Rate>> {
    const { queryString, params } = RatesBuildQueryUtil.buildQuery(options);

    const query = await this.createQueryBuilder('exchange-rates')
      .where(queryString, params)
      .offset(options.skip)
      .limit(options.limit);

    const sort = options.sort ?? GetRatesSort.newest;

    RatesOrderUtil.applySort(query, sort);
    return query.getMany();
  }

  public async getCount(options: GetRatesOptions): Promise<number> {
    const { queryString, params } = RatesBuildQueryUtil.buildQuery(options);

    const query = await this.createQueryBuilder('exchange-rates').where(
      queryString,
      params,
    );

    return await query.getCount();
  }
}