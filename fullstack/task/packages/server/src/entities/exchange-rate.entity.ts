import { Field, Float, ObjectType } from '@nestjs/graphql';
import { IsDecimal, IsString, Length } from 'class-validator';
import { Column, Entity, Index } from 'typeorm';
import { EntityWithMeta } from '../common';
import { VAR_CHAR } from './constants';

@ObjectType()
@Entity('exchange_rates')
@Index('IDX_exchange_rates_currency_code', ['currencyCode'], { unique: true })
export class ExchangeRate extends EntityWithMeta {
    @IsString()
    @Field(() => String)
    @Column({ ...VAR_CHAR })
    public country!: string;

    @IsString()
    @Field(() => String)
    @Column({ ...VAR_CHAR })
    public currency!: string;

    @IsDecimal()
    @Field(() => Float)
    @Column({ type: 'decimal', precision: 10, scale: 0 })
    public amount!: number;

    @IsString()
    @Length(3, 3)
    @Field(() => String)
    @Column({ type: 'varchar', length: 3 })
    public currencyCode!: string;

    @IsDecimal()
    @Field(() => Float)
    @Column({ type: 'decimal', precision: 10, scale: 6 })
    public rate!: number;
}
