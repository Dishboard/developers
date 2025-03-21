import { Field, InputType as GQLInputType, Int } from '@nestjs/graphql'
import { IsInt, IsOptional } from 'class-validator'
import { BaseInput } from '../../../common/BaseInput'
import { DefaultDtoConstructorFields } from '../../../common/utils/TypesUtil'

@GQLInputType()
export class GetRatesFilters extends BaseInput {

  @Field(() => Int, { nullable: true })
  @IsInt()
  @IsOptional()
  public amount?: number

  constructor(fields: DefaultDtoConstructorFields<GetRatesFilters>) {
    super(fields)
  }
}
