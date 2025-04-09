import { useQuery } from '@apollo/client';
import getExchangeRates from '../graphql/queries/get-exchange-rates.gql';
import { ExchangeRatesTable } from '../components/exchange-rates-table';

export const ExchangeRatesPage = () => {
  const { loading, error, data } = useQuery(getExchangeRates);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return <div>
    <h1>Exchange Rates</h1>
    <ExchangeRatesTable data={data.exchangeRates} />
  </div>;
}
