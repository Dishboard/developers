import { Field, ObjectType } from '@nestjs/graphql'
import { BaseInput } from '../../../common/BaseInput'
import { Pagination } from '../../../common/Pagination'
import { DefaultDtoConstructorFields } from '../../../common/utils/TypesUtil'
import { Rate } from '../../../entities'

@ObjectType()
export class GetRatesResponse extends BaseInput {
  @Field(() => [Rate])
    public items!: Rate[]

  @Field(() => Pagination)
  public pagination: Pagination

  constructor(fields: DefaultDtoConstructorFields<GetRatesResponse>) {
    super(fields);

    this.pagination = (fields.pagination as Pagination) ?? new Pagination();  }
}
