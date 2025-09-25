import React from 'react';
import styled from 'styled-components';

export interface ExchangeRate {
    id: string;
    currencyCode: string;
    country: string;
    currency: string;
    amount: number;
    rate: number;
    createdAt: string;
    updatedAt: string;
}

interface ExchangeRateTableProps {
    rates: ExchangeRate[];
}

const Table = styled.table`
    width: 100%;
    border-collapse: collapse;
    background: white;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: ️0 2px 10px rgba(0, 0, 0, 0.1);
`;

const TableHeader = styled.th`
    background: #f8f9fa;
    padding: 15px;
    text-align: left;
    font-weight: 600;
    color: #495057;
    border-bottom: 2px solid #dee2e6;
`;

const TableRow = styled.tr<React.HTMLAttributes<HTMLTableRowElement>>`
    &:nth-child(even) {
        background: #f8f9fa;
    }

    &:hover {
        background: #e9ecef;
    }
`;

const TableCell = styled.td`
    padding: 12px 15px;
    border-bottom: 1px solid #dee2e6;
`;

const CurrencyCode = styled.span`
    font-weight: 600;
    color: #007bff;
`;

const Rate = styled.span`
    font-weight: 600;
    color: #28a745;
`;

const ExchangeRateTable: React.FC<ExchangeRateTableProps> = ({ rates }) => {
    return (
        <Table>
            <thead>
                <tr>
                    <TableHeader>Country</TableHeader>
                    <TableHeader>Currency</TableHeader>
                    <TableHeader>Amount</TableHeader>
                    <TableHeader>Code</TableHeader>
                    <TableHeader>Rate (CZK)</TableHeader>
                </tr>
            </thead>
            <tbody>
                {rates?.map((rate) => (
                    <TableRow key={rate.id}>
                        <TableCell>{rate.country}</TableCell>
                        <TableCell>{rate.currency}</TableCell>
                        <TableCell>{rate.amount}</TableCell>
                        <TableCell>
                            <CurrencyCode>{rate.currencyCode}</CurrencyCode>
                        </TableCell>
                        <TableCell>
                            <Rate>{rate.rate.toFixed(4)}</Rate>
                        </TableCell>
                    </TableRow>
                ))}
            </tbody>
        </Table>
    );
};

export default ExchangeRateTable;
