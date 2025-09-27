import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { FetchRateData } from '../../entities';

@Injectable()
export class FetchRateService {
    private readonly CNB_URL: string;
    constructor(private configService: ConfigService) {
        const CNB_URL = this.configService.get('CNB_URL') as string;
        if (!CNB_URL) {
            throw new Error('CNB_URL is not configured');
        }
        this.CNB_URL = CNB_URL;
    }

    public fetchRatesFromCnb = async (): Promise<FetchRateData[]> => {
        try {
            const response = await fetch(this.CNB_URL);

            if (!response.ok) {
                throw new Error(`CNB API returned ${response.status} ${response.statusText}`);
            }

            const data = await response.json();

            return data.rates;
        } catch (error) {
            throw new Error(`Failed to fetch CNB rates: ${error.message}`);
        }
    };
}
