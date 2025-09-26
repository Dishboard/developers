import { EntityWithMeta } from '../common';
import { ExchangeRate } from './ExchangeRate.entity';

export type FetchRateData = Omit<ExchangeRate, keyof EntityWithMeta | 'fetchedAt'>;
