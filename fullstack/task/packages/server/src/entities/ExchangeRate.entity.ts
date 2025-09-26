import { Field, Float, Int, ObjectType } from '@nestjs/graphql';
import {
    IsDateString,
    IsInt,
    IsNumber,
    IsPositive,
    IsString,
    Length,
    MinLength,
} from 'class-validator';
import { Column, Entity } from 'typeorm';
import { EntityWithMeta, omittedEntityMetaColumns } from '../common';
import { VAR_CHAR } from './constants';

@ObjectType()
@Entity()
export class ExchangeRate extends EntityWithMeta {
    @IsDateString()
    @Field(() => String, { nullable: true })
    @Column({ type: 'date', nullable: true })
    validFor?: string;

    @IsInt()
    @IsPositive()
    @Field(() => Int)
    @Column({ type: 'int' })
    order!: number;

    @IsString()
    @MinLength(1)
    @Field(() => String)
    @Column({ ...VAR_CHAR })
    country!: string;

    @IsString()
    @MinLength(1)
    @Field(() => String)
    @Column({ ...VAR_CHAR })
    currency!: string;

    @IsInt()
    @IsPositive()
    @Field(() => Int)
    @Column({ type: 'int' })
    amount!: number;

    @IsString()
    @Length(3, 3)
    @Field(() => String)
    @Column({ type: 'varchar', length: 3 })
    currencyCode!: string;

    @IsNumber()
    @Field(() => Float)
    @Column({ type: 'numeric', precision: 14, scale: 6 })
    rate!: number;

    @IsDateString()
    @Field(() => String)
    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', nullable: false })
    fetchedAt!: Date;
}
