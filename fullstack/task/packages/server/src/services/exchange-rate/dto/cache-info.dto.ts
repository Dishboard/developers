import { Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class CacheInfo {
    @Field(() => Date, { nullable: true })
    lastFetchedAt?: Date | null;

    @Field(() => Date, { nullable: true })
    expiresAt?: Date | null;
}
