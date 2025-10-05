import { useQuery } from '@apollo/client';
import { GET_EXCHANGE_RATES } from '../graphql';

export interface ExchangeRate {
    id: string;
    country: string;
    currency: string;
    amount: number;
    code: string;
    rate: number;
    fetchedAt: string;
}

export interface UseExchangeRatesResult {
    exchangeRates: ExchangeRate[];
    loading: boolean;
    error: Error | null;
    refetch: () => void;
}

export const useExchangeRates = (): UseExchangeRatesResult => {
    const { loading, error, data, refetch } = useQuery(GET_EXCHANGE_RATES);

    return {
        exchangeRates: data?.exchangeRates || [],
        loading,
        error: error || null,
        refetch,
    };
};
