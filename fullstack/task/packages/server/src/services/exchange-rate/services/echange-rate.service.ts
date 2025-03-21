import { Injectable } from '@nestjs/common';
import axios from 'axios';
import { parseStringPromise } from 'xml2js';
import { ExchangeRateData, RawExchangeRate } from '../interfaces/';
import { Logger } from '../../../common/logger/Logger';
import { RatesApiError } from '../../../common/errors/RatesApiError';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class ExchangeRateService {
    private readonly logger = new Logger(ExchangeRateService.name);
    private readonly rateApiUrl: string;

    constructor(
        private readonly configService: ConfigService,
    ) {
        this.rateApiUrl = this.configService.get<string>('RATE_API_URL') || '';
    }    
    
    /**
     * Fetches the latest exchange rates from the Czech National Bank API
     * @returns The raw parsed XML data without any mapping
     */
    public async getRates(): Promise<RawExchangeRate[]> {
        this.logger.log('Last updates more than 5 minutes ago. Time to update from the API.');
        
        try {
            const response = await axios.get(this.rateApiUrl);
            
            const result = await parseStringPromise(response.data, {
                explicitArray: false,
                mergeAttrs: true,
            }) as ExchangeRateData;
            
            return result?.kurzy?.tabulka?.radek as RawExchangeRate[];
            
        } catch (error) {
            throw new RatesApiError('Failed to fetch exchange rates from the API');
        }
    }
}
