
import { SelectQueryBuilder } from 'typeorm';
import { GetRatesSort } from '../dto';


export class RatesOrderUtil {
  public static applySort(query: SelectQueryBuilder<any>, sort: GetRatesSort): void {
    switch (sort) {
      case GetRatesSort.oldest:
        query.orderBy('exchange-rates.createdAtUtc', 'ASC')
        break
      case GetRatesSort.newest:
      default:
        query.orderBy('exchange-rates.createdAtUtc', 'DESC')
    }
  }
}
