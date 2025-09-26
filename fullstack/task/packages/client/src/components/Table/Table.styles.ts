import styled from 'styled-components';

export const StyledTable = styled.table`
    width: 100%;
    border-collapse: collapse; /* Removes double borders */
    font-family: Arial, sans-serif;
    font-size: 14px;
`;

export const TableHeader = styled.th`
    background-color: #f8f9fa;
    color: #333;
    text-align: left;
    padding: 12px 15px;
    border-bottom: 2px solid #ddd;
    text-transform: uppercase;
    letter-spacing: 0.05em;
`;

export const TableRow = styled.tr`
    &:nth-child(even) {
        background-color: #f4f6f9;
    }

    &:hover {
        background-color: #e9ecef;
        transition: background-color 0.2s ease;
    }
`;

export const TableCell = styled.td`
    padding: 12px 15px;
    border-bottom: 1px solid #eee;
    color: #555;
`;
