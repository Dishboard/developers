import { Field, InputType, Int } from '@nestjs/graphql'
import {
  IsEnum,
  IsInstance,
  IsInt,
  IsOptional,
  Max,
  ValidateNested,
} from 'class-validator'
import { BaseInput } from '../../../common/BaseInput'
import { GetRatesSort } from './rates.sort'
import { DefaultDtoConstructorFields } from '../../../common/utils/TypesUtil'
import { GetRatesFilters } from './rates.filters'

@InputType()
export class GetRatesOptions extends BaseInput {
  @Field(() => GetRatesFilters, { nullable: true })
  @IsInstance(GetRatesFilters)
  @ValidateNested()
  @IsOptional()
  public filters?: GetRatesFilters

  @Field(() => GetRatesSort, { nullable: true })
  @IsEnum(GetRatesSort)
  @IsOptional()
  public sort?: GetRatesSort

  @Field(() => Int)
  @IsInt()
  @Max(100)
  @IsOptional()
  public skip?: number

  @Field(() => Int)
  @IsInt()
  @Max(100)
  @IsOptional()
  public limit?: number

  constructor(fields: DefaultDtoConstructorFields<GetRatesOptions>) {
    super(fields)
    this.skip = this.skip ?? 0
    this.limit = this.limit ?? 20
  }
}
