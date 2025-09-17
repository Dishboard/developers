import { Field, ObjectType } from '@nestjs/graphql';
import { IsString } from 'class-validator';
import { Column, Entity, PrimaryColumn } from 'typeorm';

@ObjectType()
@Entity('cache_metadata')
export class CacheMetadata {
    @IsString()
    @Field(() => String)
    @PrimaryColumn({ type: 'varchar', length: 50, name: 'cache_key' })
    public cacheKey!: string;

    @Field(() => Date)
    @Column({ type: 'timestamptz', name: 'last_fetched_at' })
    public lastFetchedAt!: Date;
}
