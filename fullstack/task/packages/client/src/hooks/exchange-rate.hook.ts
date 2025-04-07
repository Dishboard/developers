import { gql, useQuery } from '@apollo/client';

export const useExchangeRates = () => {
    const { data, loading, error } = useQuery(gql`
        query exchangeRates {
            exchangeRates {
                country
                currency
                code
                rate
            }
        }
    `);

    const tableColumns = [
        {
            title: 'Country',
            dataIndex: 'country',
            key: 'country',
        },
        {
            title: 'Currency',
            dataIndex: 'currency',
            key: 'currency',
        },
        {
            title: 'Code',
            dataIndex: 'code',
            key: 'code',
        },
        {
            title: 'Rate',
            dataIndex: 'rate',
            key: 'rate',
        },
    ];
    return {
        data: data?.exchangeRates,
        loading,
        error,
        tableColumns,
    };
};
