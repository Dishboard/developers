import { Field, ObjectType } from '@nestjs/graphql';
import { ExchangeRate } from '../../../entities';
import { CacheInfo } from './cache-info.dto';

@ObjectType()
export class ExchangeRatesResponse {
    @Field(() => [ExchangeRate])
    exchangeRates!: ExchangeRate[];
}
