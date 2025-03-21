import { Field, ObjectType } from '@nestjs/graphql'
import { IsNumber, IsString, MaxLength } from 'class-validator'
import { Column, Entity, Unique } from 'typeorm'
import { EntityWithMeta } from '../common'
@ObjectType()
@Entity('rates')
@Unique(['code'])
export class Rate extends EntityWithMeta {
  @Field(() => String)
  @Column({ type: 'text' })
  @IsString()
  public country!: string

  @Field(() => String)
  @Column({ type: 'text' })
  @IsString()
  public currency!: string

  @Field(() => String)
  @Column({ type: 'text' })
  @IsString()
  @MaxLength(3)
  public code!: string

  @Field(() => Number)
  @Column({ type: 'int' })
  @IsNumber()
  public amount!: number

  @Field(() => Number)
  @Column({ type: 'float' })
  @IsNumber()
  public rate!: number

  constructor(object: Partial<Rate> = {}) {
    super();
    Object.assign(this, object);
  }
}