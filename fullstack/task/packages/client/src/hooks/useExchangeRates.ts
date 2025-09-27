import { QueryResult, useQuery } from '@apollo/client';
import { GET_EXCHANGE_RATES } from '../graphql/queries/exchangeRates';
import { ExchangeRate } from '../types/ExchangeRates';

export const useExchangeRates = (): QueryResult<{ exchangeRates: ExchangeRate[] }> => {
    return useQuery(GET_EXCHANGE_RATES);
};
