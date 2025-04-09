import { Field, Float, Int, ObjectType } from '@nestjs/graphql';
import { IsNumber, IsString, MinLength } from 'class-validator';
import { Column, Entity } from 'typeorm';

import { EntityWithMeta } from '../common';
import { DOUBLE_PRECISION_COLUMN, INTEGER_COLUMN, VAR_CHAR_COLUMN } from './constants';

@ObjectType()
@Entity()
export class ExchangeRate extends EntityWithMeta {
    @IsString()
    @MinLength(1)
    @Field(() => String)
    @Column({ ...VAR_CHAR_COLUMN, nullable: false, unique: true })
    public currencyCode!: string;

    @IsString()
    @MinLength(1)
    @Field(() => String)
    @Column({ ...VAR_CHAR_COLUMN })
    public country!: string;

    @IsString()
    @MinLength(1)
    @Field(() => String)
    @Column({ ...VAR_CHAR_COLUMN })
    public currency!: string;

    @IsNumber()
    @Field(() => Int)
    @Column({ ...INTEGER_COLUMN })
    public amount!: number;

    @IsNumber()
    @Field(() => Float)
    @Column({ ...DOUBLE_PRECISION_COLUMN })
    public rate!: number;
}
