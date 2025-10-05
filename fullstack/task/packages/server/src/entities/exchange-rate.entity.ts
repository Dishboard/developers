import { Field, ObjectType } from '@nestjs/graphql';
import { IsDate, IsNumber, IsString, MinLength } from 'class-validator';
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
    country!: string;

    @IsString()
    @MinLength(1)
    @Field(() => String)
    @Column({ ...VAR_CHAR })
    currency!: string;

    @IsNumber()
    @Field(() => Number)
    @Column({ type: 'int' })
    amount!: number;

    @IsString()
    @Field(() => String)
    @Column({ ...VAR_CHAR })
    code!: string;

    @IsNumber()
    @Field(() => Number)
    @Column({ type: 'decimal', precision: 10, scale: 4 })
    rate!: number;

    @IsDate()
    @Field(() => Date)
    @Column({ type: 'timestamp' })
    fetchedAt!: Date;
}
