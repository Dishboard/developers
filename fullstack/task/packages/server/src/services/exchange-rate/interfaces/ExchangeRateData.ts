import { ExchangeRateTable } from "./ExchangeRateTable";

export interface ExchangeRateData {
    kurzy: {
      tabulka: ExchangeRateTable;
    };
  }