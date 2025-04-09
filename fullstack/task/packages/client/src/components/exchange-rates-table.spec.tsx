import { render } from '@testing-library/react';
import { ExchangeRatesTable, ExchangeRatesTableProps } from './exchange-rates-table';
import { ExchangeRate } from '../graphql/types/exchange-rate';

describe('<ExchangeRatesTable />', () => {
  const data: ExchangeRatesTableProps['data'] = [
    {
      country: 'Czech Republic',
      currency: 'Czech koruna',
      currencyCode: 'CZK',
      amount: 1,
      rate: 25.2,
    } as ExchangeRate,
    {
      country: 'United States',
      currency: 'US Dollar',
      currencyCode: 'USD',
      amount: 1,
      rate: 1,
    } as ExchangeRate,
  ];

  it('renders the table headers and all exchange rates rows based on data', () => {
    const { getByText, getByTestId } = render(<ExchangeRatesTable data={data} />);

    expect(getByText('Country')).toBeInTheDocument();
    expect(getByText('Currency')).toBeInTheDocument();
    expect(getByText('Amount')).toBeInTheDocument();
    expect(getByText('Code')).toBeInTheDocument();
    expect(getByText('Rate')).toBeInTheDocument()

    data.forEach(({ country, currency, amount, currencyCode, rate }) => {
      expect(getByTestId(`country-${currencyCode}`)).toHaveTextContent(country);
      expect(getByTestId(`currency-${currencyCode}`)).toHaveTextContent(currency);
      expect(getByTestId(`amount-${currencyCode}`)).toHaveTextContent(String(amount));
      expect(getByTestId(`currencyCode-${currencyCode}`)).toHaveTextContent(currencyCode);
      expect(getByTestId(`rate-${currencyCode}`)).toHaveTextContent(String(rate));
    });
  });
});
