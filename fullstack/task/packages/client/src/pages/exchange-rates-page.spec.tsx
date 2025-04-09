import React from 'react';
import { render, waitFor } from '@testing-library/react';
import { MockedProvider } from '@apollo/client/testing';
import { ExchangeRatesPage } from './exchange-rates-page';
import getExchangeRates from '../graphql/queries/get-exchange-rates.gql';

const mockExchangeRates = [
  {
    country: 'Czech Republic',
    currency: 'Czech koruna',
    currencyCode: 'CZK',
    amount: 1,
    rate: 25.2,
    createdAtUtc: '2025-04-14T10:00:00Z',
    __typename: 'ExchangeRate',
  },
];

const mocks = [
  {
    request: {
      query: getExchangeRates,
    },
    result: {
      data: {
        exchangeRates: mockExchangeRates,
      },
    },
  },
];

describe('<ExchangeRatesPage />', () => {
  it('renders exchange rates table', async () => {
    const { getByText, getByTestId } = render(
      <MockedProvider mocks={mocks} addTypename={true}>
        <ExchangeRatesPage />
      </MockedProvider>
    );

    // Wait for data to be loaded
    await waitFor(() => {
      expect(getByText('Exchange Rates')).toBeInTheDocument();
      expect(getByTestId('country-CZK')).toHaveTextContent('Czech Republic');
      expect(getByTestId('rate-CZK')).toHaveTextContent('25.2');
    });
  });

  describe('when loading', () => {
    it('renders "Loading..." text', () => {
      const { getByText } = render(
        <MockedProvider mocks={mocks} addTypename={true}>
          <ExchangeRatesPage />
        </MockedProvider>
      );
      expect(getByText('Loading...')).toBeInTheDocument();
    });
  });

  describe('when error occurred', () => {
    it('renders error message', async () => {
      const errorMocks = [
        {
          request: {
            query: getExchangeRates,
          },
          error: new Error('Failed to fetch'),
        },
      ];

      const { getByText } = render(
        <MockedProvider mocks={errorMocks} addTypename={true}>
          <ExchangeRatesPage />
        </MockedProvider>
      );

      await waitFor(() => {
        expect(getByText(/Error: Failed to fetch/i)).toBeInTheDocument();
      });
    });
  });
});
