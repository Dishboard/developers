import { Field, Int, ObjectType } from '@nestjs/graphql'
import { IsDate, IsInt } from 'class-validator'

@ObjectType()
export class Pagination {
  @Field(() => Int)
  @IsInt()
  public numberOfHits!: number

  @Field(() => Int)
  @IsInt()
  public pageNumber!: number

  @Field(() => Int)
  @IsInt()
  public hitsPerPage!: number

  @Field(() => Int)
  @IsInt()
  public numberOfPages!: number

  @Field(() => Int)
  @IsInt()
  public hitsOnPage!: number

  @Field(() => Date)
  @IsDate()
  public lastUpdateDate!: Date

  public static createFromCountSkipLimit({
    count,
    skip,
    limit,
    lastUpdateDate,
  }: {
    count: number
    skip: number
    limit: number
    lastUpdateDate?: Date
  }) {  
    const pagination = new Pagination()
    pagination.numberOfHits = count
    pagination.pageNumber = limit !== 0 ? Math.ceil(skip / limit) : 0
    pagination.hitsPerPage = limit
    pagination.numberOfPages =
      limit !== 0 ? Math.max(Math.ceil(count / limit), 1) : 0
    pagination.hitsOnPage = Math.max(0, Math.min(limit, count - skip))

    if(lastUpdateDate) {
      pagination.lastUpdateDate = new Date(lastUpdateDate)
    }

    return pagination
  }
}
