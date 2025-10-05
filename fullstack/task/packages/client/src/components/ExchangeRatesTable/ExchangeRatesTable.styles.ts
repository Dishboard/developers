import styled from 'styled-components';

export const ExchangeRatesContainer = styled.div`
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
`;

export const ExchangeRatesHeader = styled.h1`
    text-align: center;
    color: #333;
    margin-bottom: 30px;
`;

export const ExchangeRatesTableContent = styled.table`
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 20px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    border-radius: 8px;
    overflow: hidden;
`;

export const ExchangeRatesTableHeader = styled.th`
    background-color: #f8f9fa;
    padding: 12px;
    text-align: left;
    font-weight: 600;
    color: #495057;
    border-bottom: 2px solid #dee2e6;
`;

export const ExchangeRatesTableCell = styled.td`
    padding: 12px;
    border-bottom: 1px solid #dee2e6;
`;

export const ExchangeRatesTableRow = styled.tr`
    &:hover {
        background-color: #f8f9fa;
    }
`;

export const ExchangeRatesLoadingMessage = styled.div`
    text-align: center;
    padding: 40px;
    color: #6c757d;
    font-size: 16px;
`;

export const ExchangeRatesErrorMessage = styled.div`
    text-align: center;
    padding: 40px;
    color: #dc3545;
    font-size: 16px;
    background-color: #f8d7da;
    border: 1px solid #f5c6cb;
    border-radius: 8px;
    margin-bottom: 20px;
`;

export const ExchangeRatesCacheInfo = styled.div`
    text-align: center;
    padding: 15px;
    background-color: #e7f3ff;
    border: 1px solid #b3d9ff;
    border-radius: 8px;
    color: #0066cc;
    font-size: 14px;
    margin-bottom: 20px;
`;
