import { Field, ObjectType } from '@nestjs/graphql';
import { IsDecimal, IsInt, IsNumber, IsString, MinLength } from 'class-validator';
import { Column, Entity } from 'typeorm';
import { EntityWithMeta } from '../common';
import { VAR_CHAR } from './constants';

@ObjectType()
@Entity()
export class ExchangeRate extends EntityWithMeta {

    @IsString()
    @MinLength(1)
    @Field(() => String)
    @Column({ ...VAR_CHAR })
    public currency!: string;

    @IsString()
    @MinLength(1)
    @Field(() => String)
    @Column({ ...VAR_CHAR })
    public code!: string;

    @IsString()
    @MinLength(1)
    @Field(() => String)
    @Column({ ...VAR_CHAR })
    public country!: string;

    @IsInt()
    @MinLength(1)
    @Field(() => Number)
    @Column({ type: 'int' })
    public amount!: number;

    @IsDecimal()
    @MinLength(1)
    @Field(() => Number)
    @Column({ type: 'decimal' })
    public exchangeRate!: number;

}
