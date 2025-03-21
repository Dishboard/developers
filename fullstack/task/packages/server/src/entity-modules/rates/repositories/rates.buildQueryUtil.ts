import { GetRatesOptions } from '../dto'

export class RatesBuildQueryUtil {
  public static buildQuery(options: GetRatesOptions): any {
    const filters = options.filters

    let queryString = ' true = true '
    const params = {} as any

    if (filters?.amount) {
      queryString += ` AND exchange-rates.amount = :amount`
      params.amount = filters.amount
    }

    return {
      queryString,
      params,
    }
  }
}
